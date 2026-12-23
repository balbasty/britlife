import { MAX_FILE } from '../state';
import { readAccount, type Account } from './account';

export type Trouble = 'signed-out' | 'offline' | 'busy' | 'full' | 'off' | 'gone' | 'large' | 'other';
/** Carries a kind only: never a token, an address or a reply from the server. */
export class DriveError extends Error { constructor(readonly kind: Trouble) { super(`Drive: ${kind}`); } }

const API = 'https://www.googleapis.com', NAME = 'progress.json';
const REVOKE = 'https://oauth2.googleapis.com/revoke';
const ID = /^[\w-]{5,200}$/;
export interface RemoteFile { id: string; sum: string; created: string; size: number }

async function readCapped(r: Response, max: number): Promise<string> {
  const reader = r.body?.getReader();
  if (!reader) return '';
  const parts: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { void reader.cancel(); throw new DriveError('large'); }
    parts.push(value as Uint8Array<ArrayBuffer>);
  }
  return new Blob(parts).text();
}

/** The few Drive calls the app makes: whose Drive it is, and files inside its own hidden folder. */
export class Drive {
  constructor(private token: () => string | null, private onRefused: () => void, private signal: AbortSignal, private pause = (ms: number) => new Promise<void>(r => setTimeout(r, ms))) {}

  private async once(path: string, init: RequestInit, optional = false): Promise<Response> {
    this.signal.throwIfAborted();
    const token = this.token();
    if (!token) throw new DriveError('signed-out');
    let r: Response;
    try {
      r = await fetch(API + path, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.any([this.signal, AbortSignal.timeout(30e3)]) });
    } catch { this.signal.throwIfAborted(); throw new DriveError('offline'); }
    if (r.ok) return r;
    let reason = '';
    if (r.status === 403) try { reason = String((JSON.parse(await readCapped(r, 64e3)) as { error?: { errors?: { reason?: unknown }[] } }).error?.errors?.[0]?.reason ?? ''); } catch { /* no reason given */ }
    if (r.status === 401 || /insufficientPermissions|authError/i.test(reason)) { if (!optional) this.onRefused(); throw new DriveError('signed-out'); }
    if (r.status === 429 || r.status >= 500 || /rateLimitExceeded/i.test(reason)) {
      const wait = Number(r.headers.get('retry-after'));
      throw Object.assign(new DriveError('busy'), { wait: wait > 0 ? Math.min(wait, 10) * 1000 : 0 });
    }
    throw new DriveError(r.status === 404 ? 'gone' : /storageQuota|quotaExceeded/i.test(reason) ? 'full' : /accessNotConfigured|SERVICE_DISABLED/i.test(reason) ? 'off' : 'other');
  }
  /** One more try after a short wait when the trouble is likely to pass; every call here is safe to repeat. */
  private async call(path: string, init: RequestInit = {}): Promise<Response> {
    try { return await this.once(path, init); }
    catch (e) {
      if (!(e instanceof DriveError) || (e.kind !== 'busy' && e.kind !== 'offline')) throw e;
      await this.pause((e as DriveError & { wait?: number }).wait || 1000 + Math.random() * 1000);
      return this.once(path, init);
    }
  }
  private async json(r: Response): Promise<Record<string, unknown>> {
    try { const x: unknown = JSON.parse(await readCapped(r, 1e6)); if (typeof x === 'object' && x) return x as Record<string, unknown>; } catch (e) { if (e instanceof DriveError) throw e; }
    throw new DriveError('other');
  }

  /** Whose Drive this is, which `drive.appdata` already allows. Only for show and to notice a change of account, so any trouble gives null. */
  async about(): Promise<Account | null> {
    try {
      const { user } = await this.json(await this.once('/drive/v3/about?fields=user(displayName,emailAddress)', {}, true));
      if (typeof user !== 'object' || !user) return null;
      const { displayName, emailAddress } = user as Record<string, unknown>;
      return readAccount(displayName, emailAddress);
    } catch { this.signal.throwIfAborted(); return null; }
  }
  /** Oldest first, so that every device agrees which copy to keep. */
  async list(): Promise<RemoteFile[]> {
    const q = new URLSearchParams({ spaces: 'appDataFolder', q: `name = '${NAME}' and trashed = false`, fields: 'nextPageToken,files(id,md5Checksum,createdTime,size)', pageSize: '100' });
    const x = await this.json(await this.call(`/drive/v3/files?${q}`));
    if (!Array.isArray(x.files) || x.nextPageToken) throw new DriveError('other');
    return (x.files as Record<string, unknown>[]).map(f => {
      if (typeof f.id !== 'string' || !ID.test(f.id) || typeof f.md5Checksum !== 'string' || typeof f.createdTime !== 'string') throw new DriveError('other');
      return { id: f.id, sum: f.md5Checksum, created: f.createdTime, size: Number(f.size) || 0 };
    }).sort((a, b) => (a.created + a.id < b.created + b.id ? -1 : 1));
  }
  async read(id: string): Promise<string> { return readCapped(await this.call(`/drive/v3/files/${id}?alt=media`), MAX_FILE); }
  async update(id: string, text: string): Promise<void> {
    await this.call(`/upload/drive/v3/files/${id}?uploadType=media&fields=id`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text });
  }
  async create(text: string): Promise<string> {
    const edge = `part-${crypto.randomUUID()}`, meta = JSON.stringify({ name: NAME, mimeType: 'application/json', parents: ['appDataFolder'] });
    const body = `--${edge}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${edge}\r\nContent-Type: application/json\r\n\r\n${text}\r\n--${edge}--`;
    const x = await this.json(await this.call('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${edge}` }, body }));
    if (typeof x.id !== 'string' || !ID.test(x.id)) throw new DriveError('other');
    return x.id;
  }
  /** Permanent: files in this folder do not go to the bin. */
  async remove(id: string): Promise<void> {
    try { await this.call(`/drive/v3/files/${id}`, { method: 'DELETE' }); } catch (e) { if (!(e instanceof DriveError && e.kind === 'gone')) throw e; }
  }
}

/** Asks Google to end the app's access for this person, on all their devices. */
export async function revoke(token: string): Promise<boolean> {
  try { return (await fetch(REVOKE, { method: 'POST', body: new URLSearchParams({ token }), credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15e3) })).ok; } catch { return false; }
}
