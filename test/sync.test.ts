import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { exportState, newLock, openFile } from '../src/lib/backup';
import { NewerVersionError, StateError, acceptErase, changeSettings, combineWith, erase, joinMocks, mergeStates, newState, parseState, replaceWith, sameShared, toShared, type State } from '../src/lib/state';
import { readAccount, sameAccount } from '../src/lib/sync/account';
import { PENDING_KEY, SCOPE, TokenBox, beginSignIn, takeReply, validClientId } from '../src/lib/sync/auth';
import { Drive, DriveError, type RemoteFile } from '../src/lib/sync/drive';
import { distinct, findEarlier, fullest, openShut } from '../src/lib/sync/earlier';
import { EraseAhead, FutureCopy, NeedsChoice, NeedsPassphrase, OtherCopy, holdsCopy, syncOnce, type Local, type Plan } from '../src/lib/sync/engine';
import { GOOGLE_CLIENT_ID } from './config';
import { GOOGLE_CLIENT_ID as SHIPPED } from '../src/config';

/** Small ranges on purpose: ties are where a merge goes wrong. */
function rng(seed: number) { return (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 16) % n; }; }
function random(r: (n: number) => number): State {
  const s = newState(1000 + r(3));
  s.resetAt = r(4) ? 0 : r(3) * 100; s.prefsAt = r(3); s.settings = { ...s.settings, goal: [10, 20, 40][r(3)]!, session: r(2) ? 5 : 10, shuffle: !r(2), testDate: r(2) ? '2026-05-01' : null };
  for (const id of ['a.x', 'a.y', 'a.z']) if (r(4)) s.facts[id] = { ...(r(3) ? { m: { due: 5 + r(3), last: 1 + r(2), s: 1 + r(2), d: 1 + r(2), reps: r(3), lapses: r(2), st: r(3) } } : {}), ...(r(2) ? { learned: 1 + r(3) } : {}), ...(r(2) ? { lastQ: `a.q${r(3)}` } : {}) };
  for (const id of ['a.q1', 'a.q2']) if (r(3)) { const n = 1 + r(3); s.questions[id] = { n, right: r(n + 1), last: 1 + r(2) }; }
  for (const d of ['2026-01-01', '2026-01-02']) if (r(3)) { const n = r(4); s.days[d] = { n, right: r(n + 1), learned: r(3) }; }
  const n = r(4); s.fresh = { n, right: r(n + 1) };
  for (let i = r(4); i > 0; i--) s.mocks = joinMocks(s.mocks, [{ id: `m${r(4)}`, at: 1 + r(3), secs: r(2), score: r(2), items: [{ q: 'a.q1', a: [r(2)] }] }]);
  return s;
}
const canon = (s: State) => JSON.stringify(toShared(s), (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));

describe('merging as a shared history', () => {
  it('gives one answer in any order, any grouping and any number of times', () => {
    const r = rng(7);
    for (let i = 0; i < 4000; i++) {
      const a = random(r), b = random(r), c = random(r), ab = mergeStates(a, b);
      expect(canon(ab)).toBe(canon(mergeStates(b, a)));
      expect(canon(mergeStates(ab, c))).toBe(canon(mergeStates(a, mergeStates(b, c))));
      expect(canon(mergeStates(ab, b))).toBe(canon(ab));
      expect(canon(mergeStates(a, a))).toBe(canon(a));
      expect(() => parseState(JSON.parse(JSON.stringify(ab)))).not.toThrow();
    }
  });
  it('keeps the cap on tests independent of order', () => {
    const r = rng(3), some = (n: number) => Array.from({ length: n }, () => ({ id: `m${r(9)}`, at: r(6), secs: 0, score: 0, items: [{ q: 'a.q1', a: [] }] }));
    for (let i = 0; i < 2000; i++) { const [a, b, c] = [joinMocks([], some(4), 3), joinMocks([], some(4), 3), joinMocks([], some(4), 3)]; expect(joinMocks(joinMocks(a, b, 3), c, 3)).toEqual(joinMocks(a, joinMocks(b, c, 3), 3)); }
  });
  it('leaves look, unfinished test and backup date to each device', () => {
    const a = newState(1), b = newState(1);
    a.settings.theme = 'dark'; a.backupAt = 5; b.active = { id: 'm', startedAt: 5, deadline: 9, cur: 0, items: [{ q: 'a.q1', a: [], order: [0], flag: false }] };
    expect(mergeStates(a, b)).toMatchObject({ settings: { theme: 'dark' }, backupAt: 5, active: null });
    expect(mergeStates(b, a).active).toEqual(b.active);
    expect(JSON.stringify(toShared(b))).toContain('"active":null');
  });
  it('takes study settings from whoever changed them last', () => {
    const a = changeSettings(newState(1), { goal: 40 }), b = changeSettings({ ...newState(1), prefsAt: a.prefsAt }, { goal: 10 });
    expect(mergeStates(a, b).settings.goal).toBe(10); expect(mergeStates(b, a).settings.goal).toBe(10);
    expect(changeSettings(a, { theme: 'dark' }).prefsAt).toBe(a.prefsAt);
  });
});

const busy = (): State => ({ ...newState(1), facts: { 'a.x': { learned: 5 } }, mocks: [{ id: 'm', at: 5, secs: 1, score: 0, items: [{ q: 'a.q1', a: [] }] }] });
describe('erasing', () => {
  it('stays erased when older copies come back, and a second erase counts too', () => {
    const old = busy(), gone = erase(old);
    for (const m of [mergeStates(gone, old), mergeStates(old, gone)]) { expect(m.facts).toEqual({}); expect(m.mocks).toEqual([]); }
    const again = { ...gone, facts: { 'b.y': { learned: 9 } } };
    expect(mergeStates(old, again).facts).toEqual(again.facts);
    expect(erase(again).resetAt).toBeGreaterThan(again.resetAt);
  });
  it('replacing by a file sticks, and combining with an older file brings it back on request', () => {
    const here = { ...newState(1), facts: { 'b.y': { learned: 9 } } }, file = busy(), now = replaceWith(here, file);
    expect(mergeStates(now, here).facts).toEqual(file.facts);
    expect(combineWith(erase(here), file).facts).toEqual(file.facts);
    expect(replaceWith(newState(1), file).resetAt).toBe(0);
  });
  it('reads files from before the change', () => {
    const { resetAt: _, prefsAt: __, ...old } = busy();
    expect(parseState({ ...old, v: 1 })).toEqual(busy());
  });
});

class Box { data = new Map<string, string>(); getItem(k: string) { return this.data.get(k) ?? null; } setItem(k: string, v: string) { this.data.set(k, v); } removeItem(k: string) { this.data.delete(k); } }
describe('sign-in', () => {
  const start = (box: Box, route = '#/settings') => new URL(beginSignIn({ clientId: GOOGLE_CLIENT_ID, redirectUri: 'https://x.example/app/', box, route, then: 'sync', choose: true, now: 1000 }));
  const back = (box: Box, hash: string, o: { search?: string; now?: number } = {}) => { const seen: string[] = []; const r = takeReply({ hash, search: o.search ?? '', pathname: '/app/' }, p => seen.push(p), () => box, o.now ?? 2000); return { r, seen }; };
  const good = (state: string) => `#state=${state}&access_token=ya29.tokentokentoken&token_type=Bearer&expires_in=3599&scope=${encodeURIComponent(SCOPE)}`;

  it('ships without a client ID and checks the shape of one', () => {
    expect(SHIPPED === '' || validClientId(SHIPPED)).toBe(true); expect(validClientId(GOOGLE_CLIENT_ID)).toBe(true);
    for (const x of ['', 'GOCSPX-secret', '1-a.apps.googleusercontent.com.evil.test', `${GOOGLE_CLIENT_ID}\n`]) expect(validClientId(x)).toBe(false);
  });
  it('asks for one permission and nothing lasting', () => {
    const u = start(new Box()), q = u.searchParams;
    expect(u.origin + u.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth');
    expect(Object.fromEntries(q)).toMatchObject({ scope: SCOPE, response_type: 'token', include_granted_scopes: 'false', redirect_uri: 'https://x.example/app/' });
    expect(q.has('access_type')).toBe(false); expect(q.get('state')).toMatch(/^[0-9a-f]{64}$/);
    expect(start(new Box()).searchParams.get('state')).not.toBe(q.get('state'));
  });
  it('passes the remembered email to Google only as a hint, and not when choosing', () => {
    const at = (o: object) => new URL(beginSignIn({ clientId: GOOGLE_CLIENT_ID, redirectUri: 'https://x.example/app/', box: new Box(), route: '#/learn', then: 'sync', now: 1, ...o })).searchParams;
    expect(at({ hint: 'a+b@x.org' }).get('login_hint')).toBe('a+b@x.org'); expect(at({ hint: 'a@x.org' }).has('prompt')).toBe(false); expect(at({}).has('login_hint')).toBe(false);
    expect(at({ hint: 'a@x.org', choose: true }).has('login_hint')).toBe(false); expect(at({ choose: true }).get('prompt')).toBe('select_account');
  });
  it('accepts its own reply once', () => {
    const box = new Box(), s = start(box).searchParams.get('state')!, { r, seen } = back(box, good(s));
    expect(r).toEqual({ kind: 'token', token: 'ya29.tokentokentoken', expiresAt: 2000 + 3599e3, then: 'sync' });
    expect(seen).toEqual(['/app/', '/app/#/settings']); expect(box.data.size).toBe(0);
    const replay = back(box, good(s)); expect(replay.r).toEqual({ kind: 'stray' }); expect(replay.seen).toEqual(['/app/']);
  });
  it('cleans up and ignores a reply nobody asked for', () => {
    for (const h of [good('0'.repeat(64)), '#error=access_denied', '#access_token=x']) { const { r, seen } = back(new Box(), h); expect(r).toEqual({ kind: 'stray' }); // nothing of the reply is passed on
      expect(seen).toEqual(['/app/']); }
    const q = back(new Box(), '#/today', { search: '?code=abc&state=1' }); expect(q.r).toEqual({ kind: 'stray' }); expect(q.seen).toEqual(['/app/']);
  });
  it('leaves ordinary addresses alone', () => { const box = new Box(); start(box); for (const h of ['', '#/today', '#/quiz/state=1&error=2', '#top']) expect(back(box, h)).toEqual({ r: null, seen: [] }); expect(box.data.size).toBe(1); });
  it.each<[string, (h: string) => string, string, number?]>([
    ['forged state', h => h.replace(/state=\w+/, `state=${'a'.repeat(64)}`), 'mismatch'], ['missing state', h => h.replace(/state=\w+&/, ''), 'mismatch'], ['doubled state', h => `${h}&state=${'a'.repeat(64)}`, 'mismatch'],
    ['missing scope', h => h.replace(/&scope=.*/, ''), 'scope'], ['other scope', h => h.replace('drive.appdata', 'drive'), 'scope'], ['refusal', h => h.replace(/access_token=[^&]+/, 'error=access_denied'), 'denied'],
    ['odd token', h => h.replace('ya29.', '<b>'), 'other'], ['no expiry', h => h.replace('3599', 'soon'), 'other'], ['late reply', h => h, 'mismatch', 1000 + 11 * 60e3],
  ])('rejects %s', (_, spoil, reason, now) => {
    const box = new Box(), s = start(box).searchParams.get('state')!, { r, seen } = back(box, spoil(good(s)), { now });
    expect(r).toEqual({ kind: 'failed', reason }); expect(seen[0]).toBe('/app/'); expect(seen.join()).not.toContain('ya29'); expect(box.data.size).toBe(0);
  });
  it('remembers that the person only wanted to look', () => { const box = new Box(), u = new URL(beginSignIn({ clientId: GOOGLE_CLIENT_ID, redirectUri: 'https://x.example/app/', box, route: '#/settings', then: 'restore', now: 1000 })); expect(back(box, good(u.searchParams.get('state')!)).r).toMatchObject({ kind: 'token', then: 'restore' }); });
  it('never returns to an address from outside', () => { for (const route of ['https://evil.test', '#//evil.test/<b>', 'javascript:1', '']) { const box = new Box(); start(box, route); expect(JSON.parse(box.data.get(PENDING_KEY)!).route).toBe('#/today'); } });
  it('drops the token a minute early and keeps it out of any printout', () => {
    vi.useFakeTimers(); const gone = vi.fn(), t = new TokenBox(gone);
    t.set('secret-token', Date.now() + 120e3); expect(t.get()).toBe('secret-token'); expect(JSON.stringify(t)).not.toContain('secret');
    vi.advanceTimersByTime(61e3); expect(t.get()).toBeNull(); expect(gone).toHaveBeenCalledOnce(); vi.useRealTimers();
  });
});

/** Drive in memory, with a hook to let something else happen in between. */
class Cloud {
  files = new Map<string, string>(); n = 0; calls: string[] = []; before: Record<string, (() => unknown) | undefined> = {};
  private async step(k: string) { this.calls.push(k); const f = this.before[k]; if (f) { this.before[k] = undefined; await f(); } }
  put(text: string) { const id = `file${++this.n}`; this.files.set(id, text); return id; }
  async list(): Promise<RemoteFile[]> { await this.step('list'); return [...this.files].map(([id, t]) => ({ id, sum: `${t.length}:${t.slice(-300)}`, created: id, size: t.length })); }
  async read(id: string) { await this.step('read'); const t = this.files.get(id); if (t === undefined) throw new DriveError('gone'); return t; }
  async update(id: string, t: string) { await this.step('write'); if (!this.files.has(id)) throw new DriveError('gone'); this.files.set(id, t); }
  async create(t: string) { await this.step('write'); return this.put(t); }
  async remove(id: string) { await this.step('remove'); this.files.delete(id); }
}
const device = (s: State) => { const d = { s, copies: [] as string[], local: null as unknown as Local }; d.local = { get: () => d.s, merge: f => { d.s = f(d.s); } }; return d; };
const run = async (c: Cloud, d: { local: Local; copies: string[] }, plan: Partial<Plan> = {}) => { const done = await syncOnce(c as unknown as Drive, d.local, { locks: [], expectLock: false, copies: d.copies, ...plan }); d.copies = done.copies; return done; };
/** Following an erase from elsewhere is asked about first, with nothing changed here or in Drive, and happens once agreed to. */
const agree = async (c: Cloud, d: ReturnType<typeof device>) => {
  const was = d.s, cloud = [...c.files.values()], e = await run(c, d).catch(x => x); expect(e).toBeInstanceOf(EraseAhead); expect(e.here).toBe(true); expect(d.s).toBe(was); expect([...c.files.values()]).toEqual(cloud);
  d.s = acceptErase(d.s, e.mark); await run(c, d); return e as EraseAhead;
};
const withFact = (id: string): State => ({ ...newState(1), facts: { [id]: { learned: 5 } } });
const stored = (c: Cloud) => { const o = openFile([...c.files.values()][0]!); if (o.locked) throw new Error('locked'); return o.state; };

describe('syncing', () => {
  it('brings two devices together, then writes nothing more', async () => {
    const c = new Cloud(), a = device(withFact('a.x')), b = device(withFact('b.y'));
    expect((await run(c, a)).first).toBe(true); await run(c, b); await run(c, a);
    expect(Object.keys(a.s.facts).sort()).toEqual(['a.x', 'b.y']); expect(sameShared(a.s, b.s)).toBe(true); expect(c.files.size).toBe(1);
    c.calls = []; await run(c, a); await run(c, b); expect(c.calls).not.toContain('write');
  });
  it('folds separate first copies into one and deletes only after writing', async () => {
    const c = new Cloud(); c.put(await exportState(withFact('a.x'))); c.put(await exportState(withFact('b.y')));
    c.before.write = () => expect(c.files.size).toBe(2);
    const d = device(newState(1)); await run(c, d); expect(c.files.size).toBe(1); expect(Object.keys(stored(c).facts)).toHaveLength(2);
    const e = new Cloud(); e.put(await exportState(withFact('a.x'))); e.put(await exportState(withFact('b.y'))); e.before.write = () => { throw new DriveError('full'); };
    await expect(run(e, device(newState(1)))).rejects.toMatchObject({ kind: 'full' }); expect(e.files.size).toBe(2);
  });
  it('starts again when another device writes meanwhile', async () => {
    const c = new Cloud(), id = c.put(await exportState(withFact('a.x'))), later = await exportState(withFact('c.z')), d = device(withFact('b.y'));
    c.before.read = () => { c.before.list = () => { c.files.set(id, later); }; };
    await run(c, d); expect(Object.keys(stored(c).facts).sort()).toEqual(['a.x', 'b.y', 'c.z']);
  });
  it('keeps what is studied while a sync is under way', async () => {
    const c = new Cloud(); c.put(await exportState(withFact('a.x'))); const d = device(withFact('b.y'));
    c.before.write = () => { d.s = { ...d.s, facts: { ...d.s.facts, 'c.z': { learned: 1 } } }; };
    await run(c, d); expect(Object.keys(d.s.facts)).toHaveLength(3); await run(c, d); expect(Object.keys(stored(c).facts)).toHaveLength(3);
  });
  it.each<[string, () => unknown, unknown]>([['damaged', () => '{"app":', StateError], ['foreign', () => '{"app":"x"}', StateError], ['newer state', async () => (await exportState(newState(1))).replace('"v":3', '"v":9'), NewerVersionError], ['newer file', async () => (await exportState(newState(1))).replace('"format":1', '"format":2'), NewerVersionError]])('leaves a %s copy alone', async (_, make, type) => {
    const c = new Cloud(), text = (await make()) as string, d = device(withFact('b.y')), was = d.s; c.put(await exportState(withFact('a.x'))); c.put(text);
    await expect(run(c, d)).rejects.toThrow(type as typeof StateError); expect([...c.files.values()][1]).toBe(text); expect(c.calls).not.toContain('write'); expect(c.calls).not.toContain('remove'); expect(d.s).toBe(was);
  });
  it('spreads an erase', async () => {
    const c = new Cloud(), a = device(busy()), b = device(busy()); await run(c, a); await run(c, b); a.s = erase(a.s); await run(c, a); await agree(c, b);
    expect(b.s.facts).toEqual({}); expect(stored(c).mocks).toEqual([]);
  });
  it('locks, asks, changes and unlocks', async () => {
    const c = new Cloud(), a = device(withFact('a.x')), b = device(withFact('b.y')); await run(c, a);
    const k1 = await newLock('four quiet otters'); await run(c, a, { switchTo: k1 });
    expect(c.files.size).toBe(1); expect(c.files.has('file1')).toBe(false); expect([...c.files.values()][0]).not.toContain('a.x');
    const was = [...c.files.values()][0], asked = await run(c, b).catch(e => e); expect(asked).toBeInstanceOf(NeedsPassphrase); expect([...c.files.values()][0]).toBe(was); expect(b.s.facts).not.toHaveProperty('a.x');
    await expect(asked.file.open(await asked.file.lockFor('four quiet otter'))).rejects.toThrow(/passphrase/);
    const kb = await asked.file.lockFor('four quiet otters'); await run(c, b, { locks: [kb], expectLock: true }); expect(Object.keys(b.s.facts)).toHaveLength(2);
    const iv = (t: string) => JSON.parse(t).sealed.iv; expect(iv([...c.files.values()][0]!)).not.toBe(iv(was!));
    await run(c, a, { locks: [k1], expectLock: true, switchTo: await newLock('five loud badgers') }); await expect(run(c, b, { locks: [kb], expectLock: true })).rejects.toBeInstanceOf(NeedsPassphrase);
    const open = new Cloud(); open.put(await exportState(withFact('a.x'))); await expect(run(open, b, { locks: [kb], expectLock: true })).rejects.toBeInstanceOf(NeedsChoice); expect(open.calls).not.toContain('write');
    await expect(run(new Cloud(), b, { expectLock: true })).rejects.toBeInstanceOf(NeedsChoice);
  }, 30000);
});

const DAY = 864e5, facts = (d: { s: State }) => Object.keys(d.s.facts).sort();
describe('separate histories', () => {
  it('a first sync never takes an old erase for a new one, on either side', async () => {
    for (const [mark, copyMark] of [[0, 100], [100, 0]] as const) {
      const c = new Cloud(), old = device({ ...withFact('a.x'), resetAt: copyMark }), fresh = device({ ...withFact('b.y'), resetAt: mark }); await run(c, old);
      old.s = { ...old.s, facts: { ...old.s.facts, 'c.z': { learned: 6 } } }; // studied since, not yet synced
      await run(c, fresh); expect(facts(fresh)).toEqual(['a.x', 'b.y']); expect(stored(c).resetAt).toBe(copyMark);
      await run(c, old); await run(c, fresh); expect(facts(old)).toEqual(['a.x', 'b.y', 'c.z']); expect(facts(fresh)).toEqual(facts(old));
      fresh.s = erase(fresh.s); await run(c, fresh); await agree(c, old); expect(facts(old)).toEqual([]); // from here on an erase counts
    }
  });
  it('holds for another account, and for a copy deleted and made again', async () => {
    const one = new Cloud(), two = new Cloud(), a = device({ ...withFact('a.x'), resetAt: 50 }), b = device({ ...withFact('b.y'), resetAt: 100 });
    await run(one, a); await run(two, b); await run(two, a); expect(facts(a)).toEqual(['a.x', 'b.y']); expect(a.s.resetAt).toBe(100);
    await run(two, b); two.files.clear(); b.s = erase(b.s); await run(two, b); await run(two, a); expect(facts(a)).toEqual(['a.x', 'b.y']);
  });
  it('two first copies with different marks cost neither device its later work', async () => {
    for (const marks of [[0, 100], [100, 0]] as const) {
      const c = new Cloud(), other = new Cloud(), a = device({ ...withFact('a.x'), resetAt: marks[0] }), b = device({ ...withFact('b.y'), resetAt: marks[1] });
      await run(c, a); await run(other, b); c.put([...other.files.values()][0]!);
      a.s = { ...a.s, facts: { ...a.s.facts, 'a.z': { learned: 1 } } }; b.s = { ...b.s, facts: { ...b.s.facts, 'b.z': { learned: 1 } } };
      await run(c, device(newState(1))); await run(c, a); await run(c, b); await run(c, a); expect(facts(a)).toEqual(['a.x', 'a.z', 'b.y', 'b.z']); expect(facts(b)).toEqual(facts(a));
    }
  });
  it('a file cannot carry its marks into this device', () => {
    const far = { ...busy(), resetAt: Date.UTC(2100, 0, 1), prefsAt: Date.UTC(2100, 0, 1) };
    for (const s of [combineWith(withFact('b.y'), far), replaceWith(withFact('b.y'), far), replaceWith(newState(1), far)]) { expect(s.resetAt).toBeLessThan(Date.now() + DAY); expect(mergeStates(erase(s), s).facts).toEqual({}); }
    expect(replaceWith(newState(1), far).prefsAt).toBeLessThan(Date.now() + DAY);
  });
});

describe('a change of passphrase cut short', () => {
  it('leaves two files that any device can bring together, then never asks again', async () => {
    const c = new Cloud(), a = device(withFact('a.x')), k1 = await newLock('four quiet otters'), k2 = await newLock('five loud badgers');
    await run(c, a, { switchTo: k1 }); const b = device(withFact('b.y')); b.copies = a.copies; const third = device(newState(1));
    c.before.remove = () => { throw new DriveError('offline'); };
    await expect(run(c, a, { locks: [k1], expectLock: true, switchTo: k2 })).rejects.toMatchObject({ kind: 'offline' }); expect(c.files.size).toBe(2);
    const ask = await run(c, b, { locks: [k1], expectLock: true }).catch(e => e); expect(ask).toBeInstanceOf(NeedsPassphrase); expect(ask.another).toBe(true); expect(ask.file.fits(k2)).toBe(true);
    const done = await run(c, b, { locks: [k2, k1], expectLock: true }); expect(c.files.size).toBe(1); expect(done.lock).toBe(k2);
    const left = openFile([...c.files.values()][0]!); expect(left.locked && left.fits(k2)).toBe(true);
    await run(c, a, { locks: [k2, k1], expectLock: true }); await run(c, third, { locks: [k2], expectLock: true }); expect(facts(third)).toEqual(['a.x', 'b.y']);
  }, 30000);
  it('writes a new file for a mix of open and locked, and drops the open one last', async () => {
    const c = new Cloud(), a = device(withFact('a.x')), k = await newLock('four quiet otters'); await run(c, a);
    c.before.remove = () => { throw new DriveError('offline'); }; await run(c, a, { switchTo: k }).catch(() => {}); expect(c.files.size).toBe(2);
    c.before.remove = () => { expect(c.files.size).toBe(3); }; await run(c, a, { locks: [k], expectLock: true }); expect(c.files.size).toBe(1); expect(openFile([...c.files.values()][0]!).locked).toBe(true);
  }, 30000);
});

describe('dates that lie ahead', () => {
  it.each(['resetAt', 'prefsAt'] as const)('leaves a copy with a future %s alone until repaired, and loses nothing', async mark => {
    for (const ahead of [Date.UTC(2100, 0, 1), Date.now() + 3 * DAY]) {
      const c = new Cloud(), a = device({ ...withFact('a.x'), [mark]: ahead }), b = device(withFact('b.y')), was = b.s, now = vi.spyOn(Date, 'now');
      now.mockReturnValue(ahead); await run(c, a); now.mockRestore(); // written by a clock that ran ahead
      const text = [...c.files.values()][0]; await expect(run(c, b)).rejects.toBeInstanceOf(FutureCopy); expect(b.s).toBe(was); expect([...c.files.values()]).toEqual([text]);
      await run(c, b, { repair: true }); expect(facts(b)).toEqual(['a.x', 'b.y']); expect(c.files.size).toBe(1);
      await run(c, a); expect(facts(a)).toEqual(['a.x', 'b.y']); expect(a.s[mark]).toBeLessThan(Date.now() + DAY); await run(c, b); // the clock is right again
      b.s = erase(b.s); await run(c, b); await agree(c, a); expect(facts(a)).toEqual([]);
    }
  });
  it('an erase works again after a clock that ran ahead', async () => {
    const c = new Cloud(), a = device(withFact('a.x')); await run(c, a); a.s = { ...erase(a.s), resetAt: Date.UTC(2100, 0, 1) }; await run(c, a); expect(stored(c).facts).toEqual({}); expect(stored(c).resetAt).toBeLessThan(Date.now() + DAY);
  });
});

describe('who is signed in', () => {
  it('keeps an ordinary name and email', () => { expect(readAccount('Zoë  O’Neil', 'Zoe.O+x@Mail.example.org')).toEqual({ name: 'Zoë O’Neil', email: 'Zoe.O+x@Mail.example.org' }); expect(readAccount(undefined, 'a@b.org')).toEqual({ name: 'a@b.org', email: 'a@b.org' }); });
  it('cuts and cleans hostile values', () => {
    const a = readAccount(`\u202eevil\u0000\n<img src=x>${'x'.repeat(5000)}`, 'a@b.org')!; expect(a.name).toMatch(/^evil <img/); expect([...a.name]).toHaveLength(80);
    for (const e of [null, 5, {}, ['a@b.org'], '', 'a', 'a@b', 'a b@c.org', 'a@b.org\nx', '<a@b.org>', `${'a'.repeat(65)}@b.org`, `a@${'b.'.repeat(200)}org`]) expect(readAccount('x', e)).toBeNull();
  });
  it('compares accounts without regard to case', () => expect(sameAccount({ name: 'x', email: 'A@b.org' }, { name: 'y', email: 'a@B.org' })).toBe(true));
});

describe('an unfamiliar copy', () => {
  it('is not combined with, prompted for or changed until the person agrees', async () => {
    const c = new Cloud(), d = device(withFact('b.y')), lock = await newLock('four quiet otters'); c.put(await exportState(withFact('a.x'), lock, ['a'.repeat(32)])); const was = d.s, text = [...c.files.values()];
    await expect(run(c, d, { expect: ['b'.repeat(32)] })).rejects.toBeInstanceOf(OtherCopy); expect(d.s).toBe(was); expect([...c.files.values()]).toEqual(text); expect(c.calls).toEqual(['list', 'read']);
    await expect(run(new Cloud(), d, { expect: ['b'.repeat(32)] })).rejects.toBeInstanceOf(OtherCopy);
    await run(c, d, { expect: ['a'.repeat(32)], locks: [lock] }); expect(facts(d)).toEqual(['a.x', 'b.y']);
    const empty = device(newState(1)); await run(c, empty, { expect: ['b'.repeat(32)], locks: [lock] }); expect(facts(empty)).toEqual(['a.x', 'b.y']); // nothing of its own to mix in
  });
  it('is told apart before deleting', async () => { const c = new Cloud(); c.put('junk'); c.put(await exportState(newState(1), null, ['a'.repeat(32)])); const d = c as unknown as Drive; expect(await holdsCopy(d, ['a'.repeat(32)])).toBe(true); expect(await holdsCopy(d, ['b'.repeat(32)])).toBe(false); });
});

describe('Drive calls', () => {
  const reply = (status: number, body: unknown = {}, headers = {}) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers });
  const refused = vi.fn(), pause = vi.fn(async () => {}), make = (token: string | null = 'ya29.secret') => new Drive(() => token, refused, new AbortController().signal, pause);
  let net: ReturnType<typeof vi.fn>;
  beforeEach(() => { net = vi.fn(); vi.stubGlobal('fetch', net); refused.mockClear(); pause.mockClear(); });
  afterEach(() => vi.unstubAllGlobals());

  it('puts the token in a header only', async () => { net.mockResolvedValue(reply(200, { files: [] })); await make().list(); const [url, init] = net.mock.calls[0]!; expect(url).not.toContain('secret'); expect(url).toContain('spaces=appDataFolder'); expect(init).toMatchObject({ credentials: 'omit', cache: 'no-store', headers: { Authorization: 'Bearer ya29.secret' } }); });
  it('tries once more, and only once, when Google is busy or unreachable', async () => {
    net.mockResolvedValueOnce(reply(503)).mockResolvedValueOnce(reply(200, { files: [] })); await make().list(); expect(net).toHaveBeenCalledTimes(2);
    net.mockReset().mockImplementation(async () => reply(429, {}, { 'retry-after': '900' })); await expect(make().list()).rejects.toMatchObject({ kind: 'busy' }); expect(net).toHaveBeenCalledTimes(2); expect(pause).toHaveBeenLastCalledWith(10000);
    net.mockReset().mockRejectedValue(new TypeError('ya29.secret')); const e = await make().list().catch(x => x); expect(e.kind).toBe('offline'); expect(`${e} ${JSON.stringify(e)}`).not.toContain('secret');
  });
  it.each([[401, '', 'signed-out'], [403, 'insufficientPermissions', 'signed-out'], [403, 'userRateLimitExceeded', 'busy'], [403, 'storageQuotaExceeded', 'full'], [403, 'accessNotConfigured', 'off'], [403, '', 'other'], [404, '', 'gone'], [400, '', 'other']])('names trouble %i %s', async (status, reason, kind) => {
    net.mockImplementation(async () => reply(status, { error: { errors: [{ reason }] } })); await expect(make().read('file1')).rejects.toMatchObject({ kind }); expect(refused).toHaveBeenCalledTimes(kind === 'signed-out' ? 1 : 0);
  });
  it('stops reading an oversized file and does not call without a token', async () => { net.mockResolvedValue(reply(200, 'x'.repeat(4 * 1024 * 1024 + 9))); await expect(make().read('file1')).rejects.toMatchObject({ kind: 'large' }); net.mockClear(); await expect(make(null).list()).rejects.toMatchObject({ kind: 'signed-out' }); expect(net).not.toHaveBeenCalled(); });
  it('looks up the person once, and any trouble there gives nobody and leaves the sign-in alone', async () => {
    net.mockResolvedValue(reply(200, { user: { displayName: 'Ada', emailAddress: 'ada@x.org', photoLink: 'https://x' } })); expect(await make().about()).toEqual({ name: 'Ada', email: 'ada@x.org' }); expect(net.mock.calls[0]![0]).toBe('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)');
    for (const r of [reply(401), reply(403, { error: { errors: [{ reason: 'insufficientPermissions' }] } }), reply(500), reply(200, 'nope'), reply(200, { user: [] }), reply(200, { user: { displayName: 'x', emailAddress: '<b>' } })]) { net.mockReset().mockResolvedValue(r); expect(await make().about()).toBeNull(); expect(net).toHaveBeenCalledTimes(1); }
    net.mockReset().mockRejectedValue(new TypeError('x')); expect(await make().about()).toBeNull(); expect(refused).not.toHaveBeenCalled();
  });
  it('refuses odd listings', async () => { for (const x of [{}, { files: [{ id: '../../x', md5Checksum: 'a', createdTime: 'b' }] }, { files: [], nextPageToken: 'x' }, 'nope']) { net.mockResolvedValue(reply(200, x)); await expect(make().list()).rejects.toMatchObject({ kind: 'other' }); } });
});

const mem = (last: number) => ({ due: last + 1000, last, s: 3, d: 5, reps: 1, lapses: 0, st: 2 });
const studied = (id: string, last: number): State => ({ ...newState(1), facts: { [id]: { learned: last, m: mem(last) } }, days: { '2026-01-01': { n: 3, right: 1, learned: 1 } } });
describe('bringing progress back', () => {
  const restore = (d: ReturnType<typeof device>, v: State) => { d.s = combineWith(d.s, v); return { rejoin: { at: Date.now(), mark: d.s.resetAt } }; };
  it.each([['the same mark', 100, 100, true], ['an older mark here', 0, 100, true], ['a newer mark here', 200, 100, true], ['a copy new to this device', 0, 100, false], ['a new copy, newer mark here', 200, 100, false]] as const)('survives the next sync and spreads: %s', async (_, here, there, known) => {
    const c = new Cloud(), old = device({ ...withFact('a.x'), resetAt: there }); await run(c, old); // the copy as it is now
    const d = device({ ...newState(1), resetAt: here }); if (known) d.copies = old.copies;
    const plan = restore(d, { ...studied('v.v', 5), resetAt: 0 }); expect(d.s.resetAt).toBe(here);
    await run(c, d, plan); expect(facts(d)).toEqual(['a.x', 'v.v']); expect(facts({ s: stored(c) })).toEqual(['a.x', 'v.v']);
    await run(c, d); await run(c, old); expect(facts(old)).toEqual(['a.x', 'v.v']); const third = device(newState(1)); await run(c, third); expect(facts(third)).toEqual(['a.x', 'v.v']); await run(c, d); expect(facts(d)).toEqual(['a.x', 'v.v']);
  });
  it('gives way to an erase made after it, but only once agreed to', async () => {
    const c = new Cloud(), a = device(withFact('a.x')); await run(c, a); const d = device(newState(1)); await run(c, d);
    const plan = { rejoin: { at: 50, mark: 0 } }; d.s = combineWith(d.s, studied('v.v', 5)); a.s = erase(a.s); await run(c, a);
    await expect(run(c, d, plan)).rejects.toBeInstanceOf(EraseAhead); expect(facts(d)).toEqual(['a.x', 'v.v']);
  });
  it('keeping progress when asked puts it back everywhere', async () => {
    const c = new Cloud(), a = device(busy()), b = device(busy()); await run(c, a); await run(c, b); a.s = erase(a.s); await run(c, a);
    const e = await run(c, b).catch(x => x); expect(e.gone).toEqual({ facts: 1, answers: 0, mocks: 1 });
    await run(c, b, { rejoin: { at: e.mark, mark: b.s.resetAt } }); expect(facts(b)).toEqual(['a.x']); await run(c, a); expect(facts(a)).toEqual(['a.x']); expect(a.s.mocks).toHaveLength(1); await run(c, b); expect(facts(b)).toEqual(['a.x']);
  });
  it('an old erase here does not quietly clear what others have studied since', async () => {
    const c = new Cloud(), a = device(withFact('a.x')), b = device(newState(1)); await run(c, a); await run(c, b); b.s = { ...erase(b.s), resetAt: 1000 }; a.s = { ...a.s, ...studied('n.n', 5000) }; await run(c, a);
    const text = [...c.files.values()], e = await run(c, b).catch(x => x); expect(e).toBeInstanceOf(EraseAhead); expect(e.here).toBe(false); expect([...c.files.values()]).toEqual(text);
    await run(c, b, { rejoin: { at: Date.now(), mark: 1000 } }); expect(facts(b)).toContain('n.n'); await run(c, a); expect(facts(a)).toContain('n.n');
  });
  it('hands over what a sync takes out of Drive', async () => {
    const c = new Cloud(), a = device(studied('a.x', 5)); await run(c, a); a.s = erase(a.s); const kept: State[] = []; a.local.keep = s => { kept.push(...s); }; await run(c, a); expect(kept).toHaveLength(1); expect(Object.keys(kept[0]!.facts)).toEqual(['a.x']);
  });
});

describe('finding earlier progress', () => {
  const drive = (files: Record<string, [string, number][]>, o: { reads?: string[] } = {}) => ({
    list: async () => Object.entries(files).map(([id, v]) => ({ id, sum: v.at(-1)![0], created: '2026-01-01T00:00:00Z', size: 10 })),
    revisions: async (id: string) => files[id]!.map(([t, at], i) => ({ id: `r${i}`, sum: t, at, size: t.length })),
    readRevision: async (id: string, r: string) => { o.reads?.push(`${id}/${r}`); return files[id]![Number(r.slice(1))]![0]; }, read: async (id: string) => files[id]!.at(-1)![0],
  }) as unknown as Drive;
  it('reads every version once, drops duplicates and empty ones, and counts what it cannot read', async () => {
    const full = { ...studied('a.x', 5), facts: { 'a.x': { m: mem(5) }, 'b.y': { m: mem(6) } } }, one = await exportState(studied('a.x', 5)), reads: string[] = [];
    const found = await findEarlier(drive({ f1: [[await exportState(full), 10], [one, 20], ['junk', 30], [await exportState({ ...studied('a.x', 5), resetAt: 9 }), 40], [one, 45], [await exportState(newState(1)), 50]] }, { reads }), []);
    expect(found.versions.map(v => v.at)).toEqual([45, 10]); expect(found.skipped).toBe(1); expect(fullest(found.versions)!.at).toBe(10); expect(reads).toHaveLength(5); expect(found.left).toBe(0);
    expect(found.seen.map(v => [v.at, v.is, v.current, v.holds?.facts, v.erased])).toEqual([[50, 'open', true, 0, undefined], [45, 'open', false, 1, undefined], [40, 'open', false, 1, 9], [30, 'unreadable', false, undefined, undefined], [10, 'open', false, 2, undefined]]);
    expect((await findEarlier(drive({ f1: [[one, 1], ['x', 2], ['y', 3]] }), [], () => {}, 2)).left).toBe(1); expect(distinct([])).toEqual([]);
  });
  it('opens locked ones with a known key or a passphrase, and says which stay shut', async () => {
    const k1 = await newLock('four quiet otters'), k2 = await newLock('five loud badgers'), d = drive({ f1: [[await exportState(studied('a.x', 5), k1), 1]], f2: [[await exportState(studied('b.y', 5), k2), 2]] });
    const found = await findEarlier(d, [k2]); expect(found.versions.map(v => v.at)).toEqual([2]); expect(found.locked).toHaveLength(1);
    expect(await openShut(found, 'wrong')).toBeNull(); const all = await openShut(found, 'four quiet otters'); expect(all!.versions.map(v => v.at)).toEqual([2, 1]); expect(all!.locked).toEqual([]); expect(found.seen.map(v => v.is)).toEqual(['open', 'locked']); expect(all!.seen.map(v => v.is)).toEqual(['open', 'open']);
    expect((await findEarlier(drive({ f1: [[(await exportState(newState(1))).replace('"v":3', '"v":9'), 1]] }), [])).seen[0]!.is).toBe('newer');
  }, 30000);
  it('asks Drive page by page', async () => {
    const net = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ nextPageToken: 'p2', revisions: [{ id: 'a=', modifiedTime: '2026-01-01T00:00:00Z', size: '5', md5Checksum: 'x' }, { id: 5 }] }))).mockResolvedValueOnce(new Response(JSON.stringify({ revisions: [{ id: 'b', modifiedTime: '2026-01-02T00:00:00Z' }] }))).mockResolvedValueOnce(new Response('text'));
    vi.stubGlobal('fetch', net); const d = new Drive(() => 'ya29.secret', () => {}, new AbortController().signal);
    expect((await d.revisions('file1')).map(r => r.id)).toEqual(['a=', 'b']); expect(net.mock.calls[1]![0]).toContain('pageToken=p2'); expect(await d.readRevision('file1', 'a=')).toBe('text'); expect(net.mock.calls[2]![0]).toBe('https://www.googleapis.com/drive/v3/files/file1/revisions/a%3D?alt=media'); vi.unstubAllGlobals();
  });
});
