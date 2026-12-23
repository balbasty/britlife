import type { Lock } from '../backup';

/** Remembers a key on this device, if asked to. The browser stores it as an object whose bytes scripts cannot read. */
const DB = 'life-in-the-uk', STORE = 'keys', NAME = 'sync';
async function run<T>(mode: IDBTransactionMode, act: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  try {
    const db = await new Promise<IDBDatabase>((ok, no) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
      r.onblocked = () => no(new Error('blocked'));
    });
    try {
      return await new Promise<T>((ok, no) => {
        const t = db.transaction(STORE, mode), r = act(t.objectStore(STORE));
        t.oncomplete = () => ok(r.result);
        t.onabort = t.onerror = () => no(t.error);
      });
    } finally { db.close(); }
  } catch { return null; }
}
export const saveKey = async (l: Lock): Promise<boolean> => (await run('readwrite', s => s.put({ key: l.key, salt: l.salt, iterations: l.iterations }, NAME))) !== null;
export const forgetKey = async (): Promise<void> => { await run('readwrite', s => s.delete(NAME)); };
export async function loadKey(): Promise<Lock | null> {
  const l = (await run<unknown>('readonly', s => s.get(NAME))) as Partial<Lock> | null | undefined;
  return l && l.key instanceof CryptoKey && l.salt instanceof Uint8Array && l.salt.length === 16 && Number.isInteger(l.iterations) ? (l as Lock) : null;
}
