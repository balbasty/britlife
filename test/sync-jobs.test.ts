import { beforeEach, expect, it, vi } from 'vitest';
import type { Plan } from '../src/lib/sync/engine';

/** What the person asks for must happen even when a quiet sync got there first. */
const log: string[] = [];
const held = vi.hoisted(() => ({ plans: [] as Plan[], open: [] as (() => void)[] }));
vi.mock('../src/boot', () => ({ claimReply: () => ({ kind: 'token', token: 'ya29.token', expiresAt: Date.now() + 3e6, then: 'sync' }) }));
vi.mock('../src/lib/sync/keys', () => ({ loadKey: async () => null, saveKey: async () => true, forgetKey: async () => {} }));
vi.mock('../src/lib/sync/engine', async original => ({
  ...(await original<object>()),
  syncOnce: (_: unknown, __: unknown, plan: Plan) => new Promise(ok => { log.push('sync'); held.plans.push(plan); held.open.push(() => ok({ lock: plan.switchTo ?? null, copies: ['x'], first: false })); }),
  deleteCopies: async () => { log.push('delete'); },
}));
const settle = () => new Promise(r => setTimeout(r, 5));
const next = async () => { await vi.waitFor(() => expect(held.open.length).toBeGreaterThan(0)); held.open.shift()!(); await settle(); };

beforeEach(() => {
  vi.resetModules(); log.length = 0; held.plans.length = 0; held.open.length = 0;
  const data = new Map<string, string>(), box = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
  vi.stubGlobal('localStorage', box); vi.stubGlobal('sessionStorage', box); vi.stubGlobal('window', { localStorage: box, addEventListener: () => {} }); vi.stubGlobal('addEventListener', () => {});
});
it('replacing the copy waits for a running sync, then really replaces it', async () => {
  const sync = await import('../src/lib/sync'); sync.resume(); await settle(); expect(log).toEqual(['sync']);
  const done = sync.startAgain(); await settle(); expect(log).toEqual(['sync']);
  await next(); await next(); await done; expect(log).toEqual(['sync', 'delete', 'sync']);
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
