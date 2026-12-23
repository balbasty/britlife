import { MAX_FILE, NewerVersionError, StateError, parseState, type State } from './state';

const APP = 'life-in-the-uk-progress';
export const ITERATIONS = 600_000;
const MAX_ITERATIONS = 5_000_000; // a hostile file must not be able to freeze the page
export class PassphraseError extends StateError {}

interface Sealed { alg: 'AES-GCM'; kdf: 'PBKDF2-SHA256'; iterations: number; salt: string; iv: string; data: string }

const b64 = (bytes: Uint8Array) => { let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(s); };
function unb64(s: unknown, what: string): Uint8Array<ArrayBuffer> {
  try { if (typeof s === 'string') return Uint8Array.from(atob(s), c => c.charCodeAt(0)); } catch { /* reported below */ }
  throw new StateError(`The encrypted part of this file is damaged (${what}).`);
}
/** A passphrase turned into a key. The key cannot be read back out, and the phrase itself is not kept anywhere. */
export interface Lock { key: CryptoKey; salt: Uint8Array<ArrayBuffer>; iterations: number }
async function deriveLock(passphrase: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<Lock> {
  const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  return { key, salt, iterations };
}
export const newLock = (passphrase: string) => deriveLock(passphrase, crypto.getRandomValues(new Uint8Array(16)), ITERATIONS);

export async function exportState(state: State, secret?: string | Lock | null, copies?: string[]): Promise<string> {
  const head = { app: APP, format: 1, exportedAt: new Date().toISOString(), ...(copies ? { copies } : {}) };
  if (!secret) return JSON.stringify({ ...head, state });
  const lock = typeof secret === 'string' ? await newLock(secret) : secret;
  const iv = crypto.getRandomValues(new Uint8Array(12)); // new every time: AES-GCM breaks if one is reused with the same key
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, lock.key, new TextEncoder().encode(JSON.stringify(state)));
  const sealed: Sealed = { alg: 'AES-GCM', kdf: 'PBKDF2-SHA256', iterations: lock.iterations, salt: b64(lock.salt), iv: b64(iv), data: b64(new Uint8Array(data)) };
  return JSON.stringify({ ...head, sealed });
}

export interface Locked {
  locked: true;
  copies: string[];
  /** Tells apart files sealed under different keys. */
  seal: string;
  unlock: (passphrase: string) => Promise<State>;
  lockFor: (passphrase: string) => Promise<Lock>;
  /** False when the file was sealed under another passphrase (or the same one, chosen afresh). */
  fits: (lock: Lock) => boolean;
  open: (lock: Lock) => Promise<State>;
}
export type Opened = { locked: false; copies: string[]; state: State } | Locked;

/** Reads a progress file. Everything in it is treated as hostile until parseState has rebuilt it. */
export function openFile(text: string): Opened {
  if (text.length > MAX_FILE) throw new StateError('That file is too large to be a progress file.');
  let file: Record<string, unknown>;
  try { file = JSON.parse(text); } catch { throw new StateError('That is not a progress file from this app.'); }
  if (typeof file !== 'object' || file === null || file.app !== APP) throw new StateError('That is not a progress file from this app.');
  if (file.format !== 1) throw new NewerVersionError('This file was made by a newer version of the app. Reload the page to update, then try again.');
  // Random labels for the Drive copies this one continues. Anything malformed counts as none, which only ever makes sync more careful.
  const copies = Array.isArray(file.copies) && file.copies.length <= 100 ? file.copies.filter((c): c is string => typeof c === 'string' && /^[0-9a-f]{32}$/.test(c)) : [];
  if (file.sealed === undefined) return { locked: false, copies, state: parseState(file.state) };
  const s = file.sealed as Partial<Sealed> | null;
  if (!s || s.alg !== 'AES-GCM' || s.kdf !== 'PBKDF2-SHA256' || !Number.isInteger(s.iterations) || s.iterations! < ITERATIONS || s.iterations! > MAX_ITERATIONS)
    throw new StateError('This file uses encryption settings the app does not accept.');
  const salt = unb64(s.salt, 'salt'), iv = unb64(s.iv, 'iv'), data = unb64(s.data, 'data');
  if (salt.length !== 16 || iv.length !== 12) throw new StateError('The encrypted part of this file is damaged (sizes).');
  const iterations = s.iterations!;
  const lockFor = (passphrase: string) => deriveLock(passphrase, salt, iterations);
  const open = async (lock: Lock) => {
    let plain: ArrayBuffer;
    try { plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, lock.key, data); }
    catch { throw new PassphraseError('That passphrase does not open this file (or the file has been altered).'); }
    let json: unknown;
    try { json = JSON.parse(new TextDecoder().decode(plain)); } catch { throw new StateError('The file opened, but its contents are damaged.'); }
    return parseState(json);
  };
  return { locked: true, copies, seal: `${iterations}:${s.salt}`, lockFor, open, fits: lock => lock.iterations === iterations && b64(lock.salt) === s.salt, unlock: async passphrase => open(await lockFor(passphrase)) };
}
