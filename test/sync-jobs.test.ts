import { beforeEach, expect, it, vi } from 'vitest';
import type { Plan } from '../src/lib/sync/engine';

/** What the person asks for must happen even when a quiet sync got there first. */
const log: string[] = [];
const held = vi.hoisted(() => ({ plans: [] as Plan[], open: [] as (() => void)[], then: 'sync' }));
vi.mock('../src/boot', () => ({ claimReply: () => (held.then === 'stray' ? { kind: 'stray' } : { kind: 'token', token: 'ya29.token', expiresAt: Date.now() + 3e6, then: held.then }) }));
vi.mock('../src/lib/sync/keys', () => ({ loadKey: async () => null, saveKey: async () => true, forgetKey: async () => {} }));
vi.mock('../src/lib/sync/engine', async original => ({
  ...(await original<object>()),
  syncOnce: (_: unknown, __: unknown, plan: Plan) => new Promise(ok => { log.push('sync'); held.plans.push(plan); held.open.push(() => ok({ lock: plan.switchTo ?? null, copies: ['x'], first: false })); }),
  setCopiesAside: async () => { log.push('aside'); }, deleteCopies: async () => { log.push('delete'); }, openAside: async () => [],
}));
vi.mock('../src/lib/sync/earlier', () => ({ findEarlier: async () => { log.push('look'); return { files: 0, seen: [], noHistory: 0, versions: [], locked: [], skipped: 0, left: 0 }; } }));
const settle = () => new Promise(r => setTimeout(r, 5));
const next = async () => { await vi.waitFor(() => expect(held.open.length).toBeGreaterThan(0)); held.open.shift()!(); await settle(); };

beforeEach(() => {
  vi.resetModules(); log.length = 0; held.plans.length = 0; held.open.length = 0; held.then = 'sync';
  const data = new Map<string, string>(), box = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
  vi.stubGlobal('localStorage', box); vi.stubGlobal('sessionStorage', box); vi.stubGlobal('window', { localStorage: box, addEventListener: () => {} }); vi.stubGlobal('addEventListener', () => {}); vi.stubGlobal('document', { addEventListener: () => {} });
});
it('replacing the copy waits for a running sync, then really replaces it', async () => {
  const sync = await import('../src/lib/sync'); sync.resume(); await settle(); expect(log).toEqual(['sync']);
  const done = sync.startAgain(); await settle(); expect(log).toEqual(['sync']);
  await next(); await next(); await done; expect(log).toEqual(['sync', 'aside', 'sync']);
});
it('a new passphrase typed during a sync is still used', async () => {
  const sync = await import('../src/lib/sync'); sync.resume(); await settle();
  const done = sync.lockWith('four quiet otters', false); await settle(); await next(); await next(); expect(await done).toBeNull();
  expect(held.plans).toHaveLength(2); expect(held.plans[0]!.switchTo).toBeUndefined(); expect(held.plans[1]!.switchTo).toBeTruthy();
});
it('says so when the sign-in has gone, instead of dropping the phrase', async () => {
  const sync = await import('../src/lib/sync'); sync.resume(); await next(); sync.disconnect();
  expect(await sync.lockWith('four quiet otters', false)).toMatch(/run out/); expect(held.plans).toHaveLength(1);
});
it('coming back from Google only to look never syncs or connects', async () => {
  held.then = 'restore'; const sync = await import('../src/lib/sync'); sync.resume(); await vi.waitFor(() => expect(sync.syncStatus().find?.search).toBeTruthy());
  expect(log).toEqual(['look']); expect(sync.syncStatus().connected).toBe(false); expect(localStorage.getItem('life-in-the-uk:sync')).toBeNull();
});
it('a reply this window did not ask for is reported and not used', async () => { held.then = 'stray'; const sync = await import('../src/lib/sync'); sync.resume(); await settle(); expect(log).toEqual([]); expect(sync.syncStatus()).toMatchObject({ stray: true, signedIn: false, connected: false }); });
