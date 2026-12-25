import { beforeEach, describe, expect, it, vi } from 'vitest';
import { exportState, newLock } from '../src/lib/backup';
import { erase, newState, type State } from '../src/lib/state';
import { Store } from '../src/lib/store';
import { findEarlier, openShut } from '../src/lib/sync/earlier';
import type { Drive } from '../src/lib/sync/drive';

/** What must hold whatever goes wrong: nothing leaves Drive or the device unkept without the person agreeing, and a sign-out leaves no trace. */
const at = vi.hoisted(() => ({ then: 'sync' }));
vi.mock('../src/boot', () => ({ claimReply: () => (at.then ? { kind: 'token', token: 'ya29.token', expiresAt: Date.now() + 3e6, then: at.then } : null) }));
vi.mock('../src/lib/sync/keys', () => ({ loadKey: async () => null, saveKey: async () => true, forgetKey: async () => {} }));

const mem = { due: 9, last: 5, s: 3, d: 5, reps: 1, lapses: 0, st: 2 }, KEY = 'life-in-the-uk:state', CONFIG = 'life-in-the-uk:sync', ADA = { displayName: 'Ada', emailAddress: 'ada@example.org' };
const st = (...ids: string[]): State => ({ ...newState(1), facts: Object.fromEntries(ids.map(id => [id, { learned: 5, m: mem }])) });
const label = ['a'.repeat(32)], file = (s: State) => exportState(s, null, label);
const settle = (ms = 15) => new Promise(r => setTimeout(r, ms));

let disk: Map<string, string>, room: number, on: Record<string, ((e: object) => void)[]>;
const fire = (type: string, e: object = {}) => { for (const f of on[type] ?? []) f(e); };
const box = { getItem: (k: string) => disk.get(k) ?? null, removeItem: (k: string) => void disk.delete(k), setItem: (k: string, v: string) => { if ([...disk].reduce((n, [a, b]) => n + (a === k ? 0 : b.length), v.length) > room) throw new DOMException('full', 'QuotaExceededError'); disk.set(k, v); } };
/** Drive, as the app sees it. `fail` says which requests go wrong, and how. */
let files: Map<string, { text: string; aside?: boolean }>, fail: (what: string) => number | undefined, calls: string[], hold: Promise<void> | null;
beforeEach(() => {
  vi.resetModules(); disk = new Map(); room = Infinity; on = {}; files = new Map(); fail = () => undefined; calls = []; hold = null; at.then = 'sync';
  const listen = (type: string, f: (e: object) => void) => { (on[type] ??= []).push(f); };
  vi.stubGlobal('localStorage', box); vi.stubGlobal('sessionStorage', box); vi.stubGlobal('window', { localStorage: box, addEventListener: listen }); vi.stubGlobal('addEventListener', listen);
  vi.stubGlobal('document', { visibilityState: 'visible', addEventListener: listen }); vi.stubGlobal('location', { origin: 'https://example.org', pathname: '/', hash: '#/settings', assign: () => { calls.push('to Google'); } });
  vi.stubGlobal('fetch', async (url: string, init: RequestInit = {}) => {
    const u = new URL(url), id = u.pathname.split('/files/')[1], what = u.pathname.endsWith('/about') ? 'about' : u.pathname.endsWith('/revoke') ? 'revoke' : init.method === 'DELETE' ? 'delete' : init.method ? 'write' : !id ? 'list' : 'read';
    calls.push(what); if (hold && what === 'about') await hold;
    const bad = fail(id ? `${what} ${id}` : what), json = (x: object, status = 200) => new Response(JSON.stringify(x), { status });
    if (bad) return json({}, bad);
    if (what === 'about') return json({ user: ADA });
    if (what === 'list') return json({ files: [...files].filter(([, f]) => !f.aside || u.searchParams.get('q')!.includes('set-aside')).map(([k, f]) => ({ id: k, md5Checksum: `${f.text.length}${f.text.slice(-200)}`, createdTime: k, size: String(f.text.length) })) });
    if (what === 'write') { const k = id ?? `file${files.size + 50}`; files.set(k, { text: id ? String(init.body) : String(init.body).split('\r\n\r\n')[2]!.split('\r\n--')[0]! }); return json({ id: k }); }
    if (what === 'delete') files.delete(id!);
    if (id?.endsWith('/revisions')) return json({ revisions: [] });
    return id && what === 'read' ? new Response(files.get(id)?.text ?? '', { status: files.has(id) ? 200 : 404 }) : json({});
  });
});
const app = async (mine: State, o: { then?: string; off?: boolean } = {}) => {
  disk.set(KEY, JSON.stringify(mine)); at.then = o.then ?? 'sync';
  if (!o.off) disk.set(CONFIG, JSON.stringify({ lastAt: 5, locked: false, copies: label, account: { name: 'Ada', email: 'ada@example.org' } }));
  const sync = await import('../src/lib/sync'), { store } = await import('../src/lib/store'); sync.resume(); await vi.waitFor(() => { const s = sync.syncStatus(); expect(s.busy || s.find?.busy || !calls.length).toBe(false); });
  return { sync, store, held: () => JSON.stringify([...disk]) };
};

describe('deleting the copy in Drive', () => {
  it('first keeps what only Drive has, in files set aside too', async () => {
    files.set('file1', { text: await file(st('a.x')) }); const { sync, held } = await app(st('a.x'));
    files.set('file1', { text: await file(st('a.x', 'only.main')) }); files.set('file2', { text: await file(st('only.aside')), aside: true }); await sync.deleteCopy();
    expect(files.size).toBe(0); expect(held()).toContain('only.main'); expect(held()).toContain('only.aside'); expect(sync.syncStatus()).toMatchObject({ connected: false, signedIn: false });
  });
  it('stops when this device cannot keep it, and goes on only when told to', async () => {
    files.set('file1', { text: await file(st('a.x')) }); const { sync, held } = await app(st('a.x'));
    files.set('file1', { text: await file(st('a.x', 'only.main')) }); room = [...disk.values()].join('').length + 20; await sync.deleteCopy();
    expect(files.size).toBe(1); expect(calls).not.toContain('delete'); expect(sync.syncStatus().ask).toMatchObject({ kind: 'room', doing: 'delete', gone: { facts: 1 } }); expect(sync.syncStatus().connected).toBe(true);
    await sync.leaveInDrive(); expect(sync.syncStatus().ask).toBeNull(); expect(files.size).toBe(1); expect(held()).not.toContain('only.main');
    await sync.deleteCopy(); await sync.goOnAnyway(); expect(files.size).toBe(0);
  });
  it.each([[503, /busy/], [401, /run out/], [500, /busy/]])('stops when a file cannot be read just now (%s)', async (status, says) => {
    files.set('file1', { text: await file(st('a.x')) }); files.set('file2', { text: await file(st('b.y')), aside: true }); const { sync } = await app(st('a.x'));
    fail = what => (what === 'read file2' ? status : undefined); await sync.deleteCopy(); expect(files.size).toBe(2); expect(sync.syncStatus().problem?.text).toMatch(says); expect(sync.syncStatus().problem?.text).toMatch(/nothing was deleted/);
  });
  it('asks before deleting what cannot be opened, and again if that has changed', async () => {
    files.set('file1', { text: await file(st('a.x')) }); const { sync } = await app(st('a.x'));
    files.set('file2', { text: await exportState(st('b.y'), 'four quiet otters', label), aside: true }); files.set('file3', { text: 'junk', aside: true }); await sync.deleteCopy();
    expect(files.size).toBe(3); expect(sync.syncStatus().ask).toMatchObject({ kind: 'shut', doing: 'delete', locked: 1, damaged: 1 });
    files.set('file4', { text: 'more junk', aside: true }); await sync.goOnAnyway(); expect(files.size).toBe(4); expect(sync.syncStatus().ask).toMatchObject({ kind: 'shut', damaged: 2 });
    await sync.goOnAnyway(); expect(files.size).toBe(0);
  });
});

describe('signing out and erasing', () => {
  it('leave nothing of the person on screen', async () => {
    files.set('file1', { text: await file(st('b.y')) }); const { sync } = await app(newState(1), { off: true });
    expect(sync.syncStatus().came?.email).toBe('ada@example.org'); await sync.findInDrive(); expect(sync.syncStatus().find?.account).toBe('ada@example.org');
    sync.forgetPerson(); expect(JSON.stringify(sync.syncStatus())).not.toContain('ada@'); expect(sync.syncStatus()).toMatchObject({ find: null, came: null, stray: false });
    await sync.findInDrive(); sync.disconnect(); expect(JSON.stringify(sync.syncStatus())).not.toContain('ada@'); expect(sync.syncStatus()).toMatchObject({ find: null, came: null, account: null, stray: false, signedIn: false });
  });
  it.each(['disconnect', 'forgetPerson'] as const)('a search under way writes nothing after %s', async how => {
    files.set('file1', { text: await file(st('a.x')) }); const { sync } = await app(st('a.x'));
    let go = () => {}; hold = new Promise(ok => { go = ok; }); const done = sync.findInDrive(); await settle(); expect(sync.syncStatus().find?.busy).toBe(true); sync[how](); go(); await done; await settle();
    expect(sync.syncStatus().find).toBeNull(); expect(JSON.stringify(sync.syncStatus())).not.toContain('ada@');
  });
  it('a search without sync ends the sign-in, and locked versions still open', async () => {
    files.set('file1', { text: await exportState(st('b.y'), 'four quiet otters') }); const { sync } = await app(newState(1), { off: true, then: 'restore' });
    expect(sync.syncStatus().find?.search?.locked).toHaveLength(1); expect(sync.syncStatus()).toMatchObject({ signedIn: false, connected: false });
    expect(await sync.openEarlier('four quiet otters')).toBeNull(); expect(sync.syncStatus().find?.search?.versions).toHaveLength(1);
    calls = []; await sync.findInDrive(); expect(calls).toEqual(['to Google']);
  });
  it.each([['pageshow', { persisted: true }], ['visibilitychange', {}], ['storage', { key: CONFIG }]] as const)('%s notices that another tab signed out or changed account', async (type, event) => {
    files.set('file1', { text: await file(st('a.x')) }); const { sync } = await app(st('a.x')); fire(type, event); expect(sync.syncStatus().signedIn).toBe(true);
    const was = disk.get(CONFIG)!; disk.set(CONFIG, was.replace(/"lastAt":\d+/, '"lastAt":7')); fire(type, event); expect(sync.syncStatus()).toMatchObject({ signedIn: true, lastAt: 7 }); // only synced
    disk.set(CONFIG, was.replaceAll('ada@', 'bob@')); fire(type, event); expect(sync.syncStatus()).toMatchObject({ signedIn: false, connected: true, account: { email: 'bob@example.org' } });
    disk.delete(CONFIG); fire(type, event); expect(sync.syncStatus()).toMatchObject({ connected: false, account: null });
  });
});

describe('a way back', () => {
  it('is checked before progress is erased', () => {
    const s = new Store(() => box as unknown as Storage); s.update(() => st('a.x')); expect(s.setAside('erase')).toBe(true); s.dropCopies();
    room = [...disk.values()].join('').length + 20; expect(s.setAside('erase')).toBe(false); expect(Object.keys(s.state.facts)).toEqual(['a.x']);
  });
  it('is checked before an erase from elsewhere is followed', async () => {
    const gone = erase(st('a.x')); files.set('file1', { text: await file(gone) }); const { sync, store } = await app(st('a.x')); expect(sync.syncStatus().ask).toMatchObject({ kind: 'erase', here: true });
    room = [...disk.values()].join('').length + 20; await sync.eraseToo(); expect(sync.syncStatus().ask).toMatchObject({ kind: 'erase', bare: true }); expect(Object.keys(store.state.facts)).toEqual(['a.x']);
    await sync.eraseToo(true); expect(store.state.facts).toEqual({}); expect(sync.syncStatus().ask).toBeNull();
  });
  it('is checked before a sync takes progress out of Drive', async () => {
    const text = await file(st('a.x', 'only.main')); files.set('file1', { text }); room = 900; const { sync, store } = await app(erase(st('a.x'))); // written elsewhere before the erase here
    expect(sync.syncStatus().ask).toMatchObject({ kind: 'room', doing: 'sync', gone: { facts: 2 } }); expect(files.get('file1')!.text).toBe(text);
    room = Infinity; await sync.leaveInDrive(); expect(Object.keys(store.state.facts).sort()).toEqual(['a.x', 'only.main']); expect(files.get('file1')!.text).toContain('only.main');
  });
  it('several copies are kept as one, so that they do not push each other out', () => {
    const s = new Store(() => box as unknown as Storage); expect(s.keepAll(['a.x', 'b.y', 'c.z', 'd.w', 'e.v'].map(id => st(id)), 'drive')).toEqual([]); expect(s.copies()).toHaveLength(1); expect(Object.keys(s.copies()[0]!.state.facts)).toHaveLength(5);
  });
});

it('a new passphrase asks about older copies it does not lock, and keeps them unless told', async () => {
  files.set('file1', { text: await file(st('a.x')) }); files.set('file2', { text: await file(st('old.one')), aside: true }); files.set('file3', { text: await exportState(st('b.y'), 'five loud badgers'), aside: true });
  const { sync, held } = await app(st('a.x')); expect(sync.syncStatus().aside).toBeNull(); await sync.lockWith('four quiet otters', false); expect(sync.syncStatus().aside).toEqual(['file2']);
  sync.keepAside(); expect(files.has('file2')).toBe(true); await sync.lockWith('six calm herons', false); await sync.deleteAside();
  expect(files.has('file2')).toBe(false); expect(files.has('file3')).toBe(true); expect(files.size).toBe(2); expect(held()).toContain('old.one'); expect(sync.syncStatus()).toMatchObject({ aside: null, connected: true });
}, 20000);

it('looks the account up again when that failed, so that a repaired copy is recognised', async () => {
  files.set('file1', { text: await file(st('a.x')) }); fail = what => (what === 'about' ? 503 : undefined); const { sync } = await app(st('a.x')); fail = () => undefined;
  files.set('file1', { text: await exportState(st('a.x', 'b.y'), null, ['b'.repeat(32)]) }); await (sync.syncNow(), vi.waitFor(() => expect(sync.syncStatus().busy).toBe(false)));
  expect(sync.syncStatus().ask).toBeNull(); expect(disk.get(KEY)).toContain('b.y');
});

it('one damaged version does not make the right passphrase look wrong', async () => {
  const k = await newLock('four quiet otters'), good = await exportState(st('a.x'), k), t = JSON.parse(await exportState(st('b.y'), k)) as { sealed: { data: string } }; t.sealed.data = 'AAAA' + t.sealed.data.slice(4);
  const v = [JSON.stringify(t), good, JSON.stringify({ ...t, exportedAt: 'x' })], d = { list: async () => [{ id: 'f1', sum: v[0], created: '2026-01-01T00:00:00Z', size: 9 }], revisions: async () => v.map((x, i) => ({ id: `r${i}`, sum: x, at: 9 - i, size: 9 })), readRevision: async (_: string, r: string) => v[+r.slice(1)], read: async () => v[0] } as unknown as Drive;
  const found = await findEarlier(d, []); expect(found.locked).toHaveLength(3); expect(await openShut(found, 'wrong one here')).toBeNull(); expect(await openShut(found, 'four quiet otters')).toMatchObject({ skipped: 2, locked: [], versions: [{ id: 'f1/r1' }] });
}, 20000);
