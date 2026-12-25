import { PassphraseError, openFile, type Lock, type Locked } from '../backup';
import { MAX_FILE, NewerVersionError, isBlank, progressText, summarise, type State } from '../state';
import { DriveError, type Drive } from './drive';

/** Finds progress in the copy in Drive and in the earlier versions Drive still has of it. Only reads: nothing is merged or written. */
export interface Version { id: string; at: number; state: State }
export interface Shut { id: string; at: number; file: Locked }
/** What each version turned out to be, for someone trying to work out what happened. */
export interface Seen { id: string; at: number; file: number; current: boolean; size: number; is: 'open' | 'locked' | 'unreadable' | 'newer' | 'unread'; holds?: { facts: number; answers: number; mocks: number }; erased?: number }
export interface Search {
  files: number; seen: Seen[]; // newest first, every version whether useful or not
  noHistory: number; // files whose earlier versions could not be listed
  versions: Version[]; // newest first, one for each different progress
  locked: Shut[]; // need a passphrase this device does not have
  skipped: number; // could not be read
  left: number; // older than the ones looked at
}
export const NEWEST = 100;
const AT_ONCE = 4;

/** One for each different progress, and none without any. */
export function distinct(all: Version[]): Version[] {
  const seen = new Set<string>();
  return all.filter(v => !isBlank(v.state)).sort((a, b) => b.at - a.at).filter(v => { const t = progressText(v.state); return !seen.has(t) && seen.add(t); });
}
const size = (s: State) => { const { facts, answers, mocks } = summarise(s); return [facts, answers, mocks]; };
/** The one with most in it: facts first, then answers, then tests. The first of equals. */
export function fullest<T extends { state: State }>(all: T[]): T | undefined {
  return all.reduce<T | undefined>((best, v) => { if (!best) return v; const a = size(v.state), b = size(best.state), i = a.findIndex((x, n) => x !== b[n]); return i >= 0 && a[i]! > b[i]! ? v : best; }, undefined);
}

const name = (w: { file: string; revision: string | null }) => `${w.file}/${w.revision ?? ''}`;
const facts = (s: State) => { const { facts, answers, mocks } = summarise(s); return { holds: { facts, answers, mocks }, ...(s.resetAt ? { erased: s.resetAt } : {}) }; };

export async function findEarlier(drive: Drive, locks: Lock[], tell: (done: number, total: number) => void = () => {}, newest = NEWEST): Promise<Search> {
  const wanted: { file: string; revision: string | null; at: number; size: number; sum: string }[] = [];
  const files = await drive.list(true);
  let noHistory = 0;
  for (const f of files) {
    let past: Awaited<ReturnType<Drive['revisions']>> = [];
    try { past = await drive.revisions(f.id); } catch (e) { if (!(e instanceof DriveError) || ['signed-out', 'offline', 'busy'].includes(e.kind)) throw e; noHistory++; } // the file itself is still worth reading
    if (!past.some(r => r.sum === f.sum)) wanted.push({ file: f.id, revision: null, at: Date.parse(f.changed ?? f.created) || 0, size: f.size, sum: f.sum });
    wanted.push(...past.map(r => ({ file: f.id, revision: r.id, at: r.at, size: r.size, sum: r.sum })));
  }
  wanted.sort((a, b) => b.at - a.at);
  const sums = new Set<string>(), different = wanted.filter(w => !w.sum || (!sums.has(w.sum) && sums.add(w.sum))), queue = different.slice(0, newest), total = queue.length;
  const versions: Version[] = [], locked: Shut[] = [];
  const seen = queue.map((w): Seen => ({ id: name(w), at: w.at, file: files.findIndex(f => f.id === w.file) + 1, current: w.revision === null || w.sum === files.find(f => f.id === w.file)!.sum, size: w.size, is: 'unread' }));
  const mark = (id: string, is: Seen['is'], state?: State) => Object.assign(seen.find(s => s.id === id)!, { is }, state && facts(state));
  let skipped = 0, done = 0;
  tell(0, total);
  const work = async () => {
    for (let w = queue.shift(); w; w = queue.shift()) {
      const id = name(w), { at } = w;
      try {
        if (w.size > MAX_FILE) throw new DriveError('large');
        const o = openFile(w.revision === null ? await drive.read(w.file) : await drive.readRevision(w.file, w.revision));
        const key = o.locked && locks.find(l => o.fits(l));
        if (o.locked && !key) { locked.push({ id, at, file: o }); mark(id, 'locked'); }
        else { const state = o.locked ? await o.open(key as Lock) : o.state; versions.push({ id, at, state }); mark(id, 'open', state); }
      } catch (e) {
        if (e instanceof DriveError && ['signed-out', 'offline', 'busy'].includes(e.kind)) { queue.length = 0; throw e; }
        mark(id, e instanceof NewerVersionError ? 'newer' : 'unreadable');
        skipped++; // damaged, foreign, or from a newer version
      }
      tell(++done, total);
    }
  };
  const ends = await Promise.allSettled(Array.from({ length: AT_ONCE }, work));
  const failed = ends.find(r => r.status === 'rejected');
  if (failed && !versions.length && !locked.length) throw failed.reason; // otherwise what was found is worth more than the trouble
  return { files: files.length, seen, noHistory, versions: distinct(versions), locked, skipped: skipped + total - done, left: different.length - total };
}

/** Opens what this passphrase fits. Null if it fits nothing. */
export async function openShut(search: Search, phrase: string): Promise<Search | null> {
  const versions: Version[] = [], still: Shut[] = [], locks = new Map<string, Lock | null>();
  const opens = (f: Locked, l: Lock) => f.open(l).then(() => true, e => !(e instanceof PassphraseError));
  let skipped = 0;
  for (const s of search.locked) {
    const { seal } = s.file;
    if (!locks.has(seal)) { // one version may be damaged, which looks like a wrong passphrase, so any that opens will do
      const l = await s.file.lockFor(phrase);
      let fits = false;
      for (const o of search.locked) if (!fits && o.file.seal === seal) fits = await opens(o.file, l);
      locks.set(seal, fits ? l : null);
    }
    const lock = locks.get(seal);
    if (!lock) still.push(s); else try { versions.push({ id: s.id, at: s.at, state: await s.file.open(lock) }); } catch { skipped++; }
  }
  const seen = search.seen.map(s => { const v = versions.find(x => x.id === s.id); return v ? { ...s, is: 'open' as const, ...facts(v.state) } : s; });
  return versions.length || skipped ? { ...search, seen, versions: distinct([...search.versions, ...versions]), locked: still, skipped: search.skipped + skipped } : null;
}
