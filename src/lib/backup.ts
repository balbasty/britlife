import { MAX_FILE, StateError, parseState, type State } from './state';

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
async function deriveKey(passphrase: string, salt: Uint8Array<ArrayBuffer>, iterations: number, use: 'encrypt' | 'decrypt') {
  const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, raw, { name: 'AES-GCM', length: 256 }, false, [use]);
}

export async function exportState(state: State, passphrase?: string): Promise<string> {
  const head = { app: APP, format: 1, exportedAt: new Date().toISOString() };
  if (!passphrase) return JSON.stringify({ ...head, state });
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt, ITERATIONS, 'encrypt');
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(state)));
  const sealed: Sealed = { alg: 'AES-GCM', kdf: 'PBKDF2-SHA256', iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) };
  return JSON.stringify({ ...head, sealed });
}

export type Opened = { locked: false; state: State } | { locked: true; unlock: (passphrase: string) => Promise<State> };

/** Reads a progress file. Everything in it is treated as hostile until parseState has rebuilt it. */
export function openFile(text: string): Opened {
  if (text.length > MAX_FILE) throw new StateError('That file is too large to be a progress file.');
  let file: Record<string, unknown>;
  try { file = JSON.parse(text); } catch { throw new StateError('That is not a progress file from this app.'); }
  if (typeof file !== 'object' || file === null || file.app !== APP) throw new StateError('That is not a progress file from this app.');
  if (file.format !== 1) throw new StateError('This file was made by a newer version of the app. Reload the page to update, then try again.');
  if (file.sealed === undefined) return { locked: false, state: parseState(file.state) };
  const s = file.sealed as Partial<Sealed> | null;
  if (!s || s.alg !== 'AES-GCM' || s.kdf !== 'PBKDF2-SHA256' || !Number.isInteger(s.iterations) || s.iterations! < ITERATIONS || s.iterations! > MAX_ITERATIONS)
    throw new StateError('This file uses encryption settings the app does not accept.');
  const salt = unb64(s.salt, 'salt'), iv = unb64(s.iv, 'iv'), data = unb64(s.data, 'data');
  if (salt.length !== 16 || iv.length !== 12) throw new StateError('The encrypted part of this file is damaged (sizes).');
  return {
    locked: true,
    unlock: async passphrase => {
      const key = await deriveKey(passphrase, salt, s.iterations!, 'decrypt');
      let plain: ArrayBuffer;
      try { plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data); }
      catch { throw new PassphraseError('That passphrase does not open this file (or the file has been altered).'); }
      let json: unknown;
      try { json = JSON.parse(new TextDecoder().decode(plain)); } catch { throw new StateError('The file opened, but its contents are damaged.'); }
      return parseState(json);
    },
  };
}
