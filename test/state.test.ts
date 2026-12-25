import { describe, expect, it, vi } from 'vitest';
import { ITERATIONS, PassphraseError, exportState, openFile } from '../src/lib/backup';
import { MAX_FILE, NewerVersionError, StateError, daysUntil, erase, mergeStates, newState, parseState, type State } from '../src/lib/state';
import { KEY, RESCUE_KEY, Store } from '../src/lib/store';

const mem = (last: number) => ({ due: last + 1000, last, s: 3, d: 5, reps: 1, lapses: 0, st: 2 });
function sample(): State {
  return {
    ...newState(1000), facts: { 'a.x': { m: mem(5000), learned: 4000, lastQ: 'a.q1' } }, questions: { 'a.q1': { n: 2, right: 1, last: 5000 } }, days: { '2026-01-02': { n: 2, right: 1, learned: 1 } }, fresh: { n: 3, right: 1 },
    mocks: [{ id: 'm1', at: 6000, secs: 60, score: 1, items: [{ q: 'a.q1', a: [0] }] }], active: { id: 'm2', startedAt: 7000, deadline: 9000, cur: 0, items: [{ q: 'a.q1', a: [], order: [1, 0], flag: true }] },
  };
}
const copy = () => JSON.parse(JSON.stringify(sample()));

describe('reading a state', () => {
  it('round-trips and drops unknown fields', () => {
    const s = sample();
    expect(parseState({ ...copy(), evil: '<img src=x onerror=alert(1)>' })).toEqual(s);
  });
  it.each<[string, (s: any) => void]>([
    ['prototype key', s => { s.facts = JSON.parse('{"__proto__":{"learned":1}}'); }], ['constructor key', s => { s.facts = { constructor: {} }; }], ['markup in an id', s => { s.facts = { 'a.<b>': {} }; }],
    ['non-finite number', s => { s.facts['a.x'].m.s = null; }], ['negative stability', s => { s.facts['a.x'].m.s = -1; }], ['more right than asked', s => { s.questions['a.q1'].right = 9; }], ['score above length', s => { s.mocks[0].score = 2; }],
    ['bad answers', s => { s.mocks[0].items[0].a = [0, 0]; }], ['endless test', s => { s.active.deadline = 1e14; }], ['cursor out of range', s => { s.active.cur = 5; }], ['bad order', s => { s.active.items[0].order = [0, 8]; }], ['order with a repeat', s => { s.active.items[0].order = [1, 1]; }], ['order of one', s => { s.mocks[0].items[0].order = [1]; }], ['order too long', s => { s.mocks[0].items[0].order = [0, 1, 2, 3, 4]; }],
    ['bad date', s => { s.settings.testDate = '2026-99-99'; }], ['bad theme', s => { s.settings.theme = 'x"onload'; }], ['too many tests', s => { s.mocks = Array(201).fill(s.mocks[0]); }], ['missing part', s => { delete s.days; }], ['array for object', s => { s.facts = []; }], ['no version', s => { delete s.v; }],
  ])('rejects %s', (_, spoil) => { const s = copy(); spoil(s); expect(() => parseState(s)).toThrow(StateError); });
  it('recognises newer versions', () => expect(() => parseState({ ...copy(), v: 4 })).toThrow(NewerVersionError));
  it('keeps which options were on screen, out of up to eight', () => {
    const s = copy(); s.active.items[0].order = [7, 1, 4, 0]; s.active.items[0].a = [7]; s.mocks[0].items[0] = { q: 'a.t1', a: [6, 2], order: [2, 6, 5, 3] };
    const back = parseState(s);
    expect(back.active!.items[0]).toMatchObject({ order: [7, 1, 4, 0], a: [7] }); expect(back.mocks[0]!.items[0]).toEqual({ q: 'a.t1', a: [6, 2], order: [2, 6, 5, 3] });
    expect(mergeStates(back, parseState(copy())).mocks[0]!.items[0]!.order).toEqual([2, 6, 5, 3]);
  });
  it('reads what version 2 saved', () => expect(parseState({ ...copy(), v: 2 })).toEqual(sample()));
  it('counts days by the calendar', () => expect(daysUntil('2026-04-01', new Date(2026, 2, 28, 23, 30).getTime())).toBe(4));
});

describe('merging', () => {
  it('keeps the latest of each and is safe to repeat', () => {
    const a = sample(), b = sample();
    b.facts = { 'a.x': { m: mem(9000), learned: 8000 }, 'b.y': { m: mem(1) } }; b.questions['a.q1'] = { n: 5, right: 4, last: 9000 }; b.days['2026-01-03'] = { n: 1, right: 1, learned: 0 }; b.mocks = [{ ...b.mocks[0]!, id: 'm9', at: 1 }]; b.settings.goal = 40;
    const m = mergeStates(a, b);
    expect(m.facts['a.x']).toEqual({ m: mem(9000), learned: 4000 });
    expect(Object.keys(m.facts)).toHaveLength(2);
    expect(m.questions['a.q1']!.n).toBe(5);
    expect(m.mocks.map(x => x.id)).toEqual(['m9', 'm1']);
    expect(m.settings.goal).toBe(40); // a tie, settled the same way on both sides
    expect(m.active).toEqual(a.active);
    expect(mergeStates(m, b)).toEqual(m);
    expect(mergeStates(a, a)).toEqual(a);
    expect(parseState(JSON.parse(JSON.stringify(m)))).toEqual(m);
  });
});

describe('progress files', () => {
  it('opens a plain copy', async () => { const o = openFile(await exportState(sample())); expect(!o.locked && o.state).toEqual(sample()); });
  it('locks, unlocks, and refuses a wrong passphrase or altered file', async () => {
    const text = await exportState(sample(), 'four quiet otters'), file = JSON.parse(text);
    expect(file.state).toBeUndefined();
    expect(file.sealed.iterations).toBeGreaterThanOrEqual(600_000);
    expect(text).not.toContain('a.q1');
    expect(JSON.parse(await exportState(sample(), 'four quiet otters')).sealed.salt).not.toBe(file.sealed.salt);
    const o = openFile(text);
    if (!o.locked) throw new Error('should be locked');
    await expect(o.unlock('four quiet otter')).rejects.toThrow(PassphraseError);
    expect(await o.unlock('four quiet otters')).toEqual(sample());
    file.sealed.data = (file.sealed.data[0] === 'A' ? 'B' : 'A') + file.sealed.data.slice(1);
    const bad = openFile(JSON.stringify(file));
    await expect(bad.locked && bad.unlock('four quiet otters')).rejects.toThrow(PassphraseError);
  }, 30000);
  it('refuses foreign, oversized and hostile files', async () => {
    for (const t of ['', '[]', 'null', '{"app":"other"}', '<html>']) expect(() => openFile(t)).toThrow(StateError);
    expect(() => openFile('x'.repeat(MAX_FILE + 1))).toThrow(/too large/);
    const file = JSON.parse(await exportState(sample(), 'four quiet otters'));
    for (const iterations of [1, ITERATIONS - 1, 1e12, '600000']) expect(() => openFile(JSON.stringify({ ...file, sealed: { ...file.sealed, iterations } }))).toThrow(/encryption settings/);
  }, 30000);
});

class Disk { data = new Map<string, string>(); fail: string | null = null; getItem(k: string) { return this.data.get(k) ?? null; } setItem(k: string, v: string) { if (this.fail) throw new DOMException('no', this.fail); this.data.set(k, v); } removeItem(k: string) { this.data.delete(k); } }
const open = (d: Disk) => new Store(() => d as unknown as Storage);
const goal = (n: number) => (s: State) => ({ ...s, settings: { ...s.settings, goal: n } });

describe('store', () => {
  it('lets two tabs add to each other', () => {
    const d = new Disk(), a = open(d), b = open(d);
    a.update(goal(40));
    b.update(s => ({ ...s, settings: { ...s.settings, session: 5 } }));
    expect(b.state.settings).toMatchObject({ goal: 40, session: 5 });
    a.external();
    expect(a.state.settings.session).toBe(5);
  });
  it('keeps going in memory when storage is full, then recovers', () => {
    const d = new Disk(), s = open(d);
    s.update(goal(10)); d.fail = 'QuotaExceededError'; s.update(goal(40));
    expect(s.status).toBe('full'); expect(s.state.settings.goal).toBe(40);
    s.update(x => ({ ...x, settings: { ...x.settings, session: 20 } }));
    d.fail = null; s.update(x => x);
    expect(s.status).toBe('ok'); expect(open(d).state.settings).toMatchObject({ goal: 40, session: 20 });
  });
  it('works without storage', () => { const s = new Store(() => { throw new DOMException('no', 'SecurityError'); }); s.update(goal(40)); expect(s.status).toBe('unavailable'); expect(s.state.settings.goal).toBe(40); });
  it('sets unreadable data aside and never overwrites data from a newer version', () => {
    const d = new Disk(); d.data.set(KEY, '{broken'); const s = open(d); expect(s.rescued).toBe(true); expect(d.data.get(RESCUE_KEY)).toBe('{broken');
    const newer = JSON.stringify({ ...copy(), v: 99 }), e = new Disk(); e.data.set(KEY, newer); const t = open(e); t.update(goal(40)); expect(t.status).toBe('newer'); expect(e.data.get(KEY)).toBe(newer);
  });
  it('never loses progress it could not read at first', () => {
    const d = new Disk(); d.data.set(KEY, JSON.stringify(copy())); let down = true;
    const s = new Store(() => { if (down) throw new DOMException('no', 'UnknownError'); return d as unknown as Storage; }); expect(s.status).toBe('unavailable');
    s.update(x => ({ ...x, facts: { 'b.y': { learned: 1 } } })); down = false; s.update(goal(40));
    expect(s.status).toBe('ok'); expect(Object.keys(open(d).state.facts).sort()).toEqual(['a.x', 'b.y']); expect(open(d).state.active).toEqual(sample().active);
  });
  it('joins what another tab saved while this one could not save', () => {
    const d = new Disk(), a = open(d), b = open(d); d.fail = 'QuotaExceededError'; a.update(s => ({ ...s, facts: { 'a.x': { learned: 1 } } })); d.fail = null;
    b.update(s => ({ ...s, facts: { ...s.facts, 'b.y': { learned: 1 } } })); a.update(x => x); expect(Object.keys(open(d).state.facts).sort()).toEqual(['a.x', 'b.y']);
  });
  it('does not save what it could not read back', () => {
    const d = new Disk(), s = open(d); s.update(goal(40)); s.update(goal(NaN)); expect(s.refused).toBe(true); expect(s.state.settings.goal).toBe(40); expect(open(d).state.settings.goal).toBe(40); s.update(goal(10)); expect(s.refused).toBe(false);
  });
  it('never puts one rescue over another', () => { const d = new Disk(); for (const t of ['{one', '{two', '{two']) { d.data.set(KEY, t); open(d); } expect(d.data.get(RESCUE_KEY)).toBe('{one'); expect(d.data.get(`${RESCUE_KEY}-2`)).toBe('{two'); expect(d.data.size).toBe(3); });
});

const having = (...ids: string[]) => (s: State): State => ({ ...s, facts: Object.fromEntries(ids.map(id => [id, { learned: 1 }])) });
const names = (s: Store) => s.copies().map(k => Object.keys(k.state.facts).join());
describe('copies set aside', () => {
  it('are made before anything is dropped, and not for ordinary changes', () => {
    const d = new Disk(), s = open(d); s.update(having('a.x')); s.update(having('a.x', 'a.y')); expect(s.copies()).toEqual([]);
    expect(s.update(erase, 'erase')).toBe(true); expect(names(s)).toEqual(['a.x,a.y']); expect(s.copies()[0]!.why).toBe('erase'); s.update(erase, 'erase'); expect(s.copies()).toHaveLength(1);
    s.dropCopies(); expect(s.copies()).toEqual([]); expect([...d.data.keys()]).toEqual([KEY]);
  });
  it('keep the last three different ones, letting go first of what another also holds', () => {
    const t = vi.spyOn(Date, 'now'); let n = 1e12; t.mockImplementation(() => ++n);
    const s = open(new Disk()); for (const ids of [['a.big', 'a.x', 'a.y'], ['a.x'], ['b.x'], ['c.x'], ['c.x']]) { s.update(having(...ids)); s.update(erase, 'erase'); } t.mockRestore();
    expect(names(s)).toEqual(['c.x', 'b.x', 'a.big,a.x,a.y']);
  });
  it('give way when there is no room for the progress itself', () => {
    const d = new Disk(), put = d.setItem.bind(d); d.setItem = (k, v) => { if ([...d.data].reduce((n, [x, y]) => n + (x === k ? 0 : y.length), v.length) > 1300) throw new DOMException('no', 'QuotaExceededError'); put(k, v); };
    const s = open(d); s.update(having('a.x')); s.update(erase, 'erase'); s.update(having(...Array.from({ length: 28 }, (_, i) => `b.fact-${i}`))); expect(s.status).toBe('ok'); expect(Object.keys(open(d).state.facts)).toHaveLength(28); expect(s.copies()).toEqual([]);
  });
  it('include an earlier rescue once it can be read', () => { const d = new Disk(); d.data.set(RESCUE_KEY, JSON.stringify(copy())); expect(open(d).copies()).toMatchObject([{ why: 'rescue', at: 1000 }]); });
});
