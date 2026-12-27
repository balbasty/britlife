import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildContent } from '../src/lib/content';
import { applyAnswer, completeLesson, schedule } from '../src/lib/learning';
import { composeMock, finishMock, startMock } from '../src/lib/mock';
import { seeded } from '../src/lib/random';
import { REAL_LEVELS, REAL_TYPES, atLeast, guessRate, readiness } from '../src/lib/readiness';
import { newState, parseState, type MockItem, type State } from '../src/lib/state';
import type { Level, Question, TopicFile } from '../src/lib/types';

const DAY = 86400e3, NOW = new Date(2026, 5, 15, 12).getTime();
const c = buildContent(readdirSync('content').filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`content/${f}`, 'utf8')) as TopicFile));
const exam = [...c.questions.values()].filter(q => q.test), at = (l: Level, n: number, from = 0) => exam.filter(q => q.level === l && q.type === 'single').slice(from, from + n);
const item = (q: Question, right: boolean, met = false): MockItem => ({ q: q.id, a: right ? q.answer : [q.options.findIndex((_, i) => !q.answer.includes(i))], order: [0, 1], ...(met ? { met: true as const } : {}) });
const sat = (s: State, items: MockItem[], when = NOW): State => ({ ...s, mocks: [...s.mocks, { id: `m${s.mocks.length}`, at: when, secs: 60, score: 0, items }] });
const all = (s: State) => completeLesson(s, [...c.facts.keys()], NOW - DAY);
const est = (s: State, now = NOW) => readiness(c, s, now);

describe('the pass estimate', () => {
  it('is for a real test, whose make-up adds up', () => { for (const x of [REAL_LEVELS, REAL_TYPES]) expect(Object.values(x).reduce((a, b) => a + b)).toBeCloseTo(1); });
  it('starts close to blind guessing', () => { const r = est(newState(NOW)); expect(r.expected).toBeGreaterThan(8); expect(r.expected).toBeLessThan(11.5); expect(r.pass).toBeLessThan(0.05); });
  it('never falls because more answers were right', () => {
    for (const met of [false, true]) {
      const base = met ? all(newState(NOW)) : newState(NOW), qs = composeMock(c, base, seeded(4)); let last = -1;
      for (let right = 0; right <= 24; right += 3) { const p = est(sat(base, qs.map((q, i) => item(q, i < right, met)))); expect(p.expected).toBeGreaterThan(last); last = p.expected; }
    }
    // The same through a whole test, with what it does to the review schedule, and one more perfect test on top.
    for (let seed = 0; seed < 12; seed++) {
      const rng = seeded(seed), some = [...c.facts.keys()].filter(() => rng() < 0.5), begun = startMock(c, completeLesson(newState(NOW), some, NOW - (seed % 3) * DAY), NOW, rng), flip = seed * 2;
      const mark = (rightAt: (i: number) => boolean) => finishMock(c, { ...begun, active: { ...begun.active!, items: begun.active!.items.map((x, i) => ({ ...x, a: item(c.questions.get(x.q)!, rightAt(i)).a })) } }, begun.active!.id, NOW);
      const less = mark(i => i % 2 === 0 && i !== flip), more = mark(i => i % 2 === 0), a = est(less), b = est(more);
      expect(b.pass).toBeGreaterThanOrEqual(a.pass); expect(b.expected).toBeGreaterThanOrEqual(a.expected); expect(est(less, NOW + 9 * DAY).pass).toBeLessThanOrEqual(est(more, NOW + 9 * DAY).pass);
      expect(est(sat(more, begun.active!.items.map(x => item(c.questions.get(x.q)!, true)), NOW + 1)).pass).toBeGreaterThanOrEqual(b.pass);
    }
  });
  it('makes more of the same score on harder questions', () => {
    for (const met of [false, true]) { const base = met ? all(newState(NOW)) : newState(NOW), score = (l: Level) => est(sat(base, at(l, 24).map((q, i) => item(q, i < 15, met)))).expected; expect(score(2)).toBeGreaterThan(score(1)); expect(score(3)).toBeGreaterThan(score(2)); }
    const first = (l: Level, right: boolean) => { let s = newState(NOW); for (const q of [...c.questions.values()].filter(x => !x.test && x.level === l).slice(0, 12)) s = applyAnswer({ ...s, facts: {} }, { question: q, correct: right, source: 'practice' }, NOW); return est({ ...s, facts: {} }).expected; };
    expect(first(3, true)).toBeGreaterThan(first(1, true)); expect(first(3, false)).toBeGreaterThan(first(1, false));
  });
  it('goes by recent tests more than old ones', () => {
    const qs = [...at(2, 24)], good = qs.map(q => item(q, true)), poor = qs.map((q, i) => item(q, i % 3 === 0));
    expect(est(sat(sat(newState(NOW), poor, NOW - 9), good)).expected).toBeGreaterThan(est(sat(sat(newState(NOW), good, NOW - 9), poor)).expected + 0.2);
  });
  it('counts an answer in one place only', () => {
    const s = startMock(c, newState(NOW), NOW, seeded(2)), id = s.active!.id, done = finishMock(c, { ...s, active: { ...s.active!, items: s.active!.items.map(i => ({ ...i, a: c.questions.get(i.q)!.answer })) } }, id, NOW);
    expect(done.fresh.n).toBe(0); expect(done.mocks[0]!.items.some(i => i.met)).toBe(false);
    // Tests saved before version 3 put their answers in the totals as well, and kept no order.
    const old = { ...newState(NOW), fresh: { n: 24, right: 20 } };
    expect(est(sat(old, at(2, 24).map(q => ({ q: q.id, a: q.answer })))).expected).toBe(est(old).expected);
  });
  it('marks what was being remembered at the time, and does not count a miss as remembering', () => {
    const s = startMock(c, newState(NOW), NOW, seeded(3)), fact = c.questions.get(s.active!.items[0]!.q)!.facts[0]!, taught = completeLesson(s, [fact], NOW - DAY), done = finishMock(c, taught, s.active!.id, NOW);
    expect(done.mocks[0]!.items.map(i => !!i.met)).toEqual(s.active!.items.map((_, i) => i === 0));
    const missed = newState(NOW), before = est(missed).expected; for (const id of c.facts.keys()) missed.facts[id] = { m: schedule(undefined, 1, NOW) };
    expect(est(missed).expected).toBeCloseTo(before);
  });
  it('lets a fading memory cost more when little else is known', () => {
    const s = all(newState(NOW)), knows = sat(s, at(2, 24).map(q => item(q, true))), drop = (x: State) => est(x).expected - est(x, NOW + 300 * DAY).expected;
    expect(drop(s)).toBeGreaterThan(0.5); expect(drop(knows)).toBeLessThan(drop(s));
  });
  it('puts up with questions it does not know, and with old saves', () => {
    const s = sat(newState(NOW), [{ q: 'gone.t1', a: [0], order: [0, 1] }, { q: 'gone.t2', a: [], order: [0, 1], met: true }]);
    expect(est(s).expected).toBe(est(newState(NOW)).expected);
    expect(parseState({ ...newState(NOW), v: 2, fresh: { n: 9, right: 7 } }).fresh).toEqual({ n: 9, right: 7 });
    const levels = [{ n: 3, right: 1 }, { n: 0, right: 0 }, { n: 2, right: 2 }]; expect(parseState({ ...newState(NOW), fresh: { n: 9, right: 7, levels } }).fresh.levels).toEqual(levels);
    for (const l of [levels.slice(1), [...levels.slice(1), { n: 1, right: 2 }], [...levels.slice(1), { n: 30, right: 1 }]]) expect(() => parseState({ ...newState(NOW), fresh: { n: 9, right: 7, levels: l } })).toThrow();
  });

  // People whose real chances are known, sitting tests here. The estimate should land near the truth, and err low.
  it('comes out about right for simulated learners', () => {
    const know = (ability: number, l: Level) => 1 / (1 + Math.exp(-(ability + { 1: 1.3, 2: 0, 3: -1.3 }[l]))), luck = REAL_TYPES.single / 4 + REAL_TYPES.multi / 6 + (REAL_TYPES.statement + REAL_TYPES.tf) / 2;
    const real = (a: number) => ([1, 2, 3] as const).reduce((t, l) => t + REAL_LEVELS[l] * know(a, l), 0), rows: string[] = [];
    for (const tests of [1, 4, 8]) {
      const bias: number[] = [], miss: number[] = [], brier: number[] = [];
      for (let j = 0; j < (tests === 1 ? 96 : process.env.SHOW ? 60 : 24); j++) { // one test each says little, so it takes more people to see past chance
        const rng = seeded(j * 7919 + tests), study = [0, 0.3, 0.6, 1][j % 4]!, unmet = -3 + 5 * rng(), kept = 1 + 2.5 * rng(), ids = [...c.facts.keys()].filter(() => rng() < study), known = new Set(ids);
        let s = completeLesson(newState(NOW - 9 * DAY), ids, NOW - 9 * DAY); for (const id of ids) s.facts[id] = { ...s.facts[id], m: schedule(s.facts[id]!.m, 3, NOW - 6 * DAY) };
        for (let i = 0; i < tests; i++) {
          s = startMock(c, s, NOW + i * 3600e3, rng);
          const items = s.active!.items.map(x => { const q = c.questions.get(x.q)!, k = know(known.has(q.facts[0]!) && rng() < 0.93 ? kept : unmet, q.level!), g = guessRate(q); return { ...x, a: item(q, rng() < g + (1 - g) * k).a }; });
          s = finishMock(c, { ...s, active: { ...s.active!, items } }, s.active!.id, NOW + i * 3600e3 + 60e3);
        }
        const held = study * 0.93, p = luck + (1 - luck) * (held * real(kept) + (1 - held) * real(unmet)), truth = atLeast(Array<number>(24).fill(p), 18), r = est(s, NOW + tests * 3600e3);
        bias.push(r.expected - 24 * p); miss.push(r.pass - truth); brier.push((r.pass - truth) ** 2);
      }
      const mean = (x: number[]) => x.reduce((a, b) => a + b, 0) / x.length;
      rows.push(`${tests} tests: marks ${mean(bias).toFixed(2)}, chance ${mean(miss).toFixed(3)}, typical error ${Math.sqrt(mean(brier)).toFixed(3)}`);
      expect(Math.abs(mean(bias)), rows.join('; ')).toBeLessThan(tests === 1 ? 2 : 1); expect(Math.abs(mean(miss)), rows.join('; ')).toBeLessThan(tests === 1 ? 0.2 : 0.1); expect(mean(miss)).toBeLessThan(0.05);
    }
    if (process.env.SHOW) console.log(rows.join('\n'));
  }, 60000);
});
