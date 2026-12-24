import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildContent, type Content } from '../src/lib/content';
import { TEST_CHAPTERS, TEST_LEVELS, TEST_TYPES, composeMock } from '../src/lib/mock';
import { seeded } from '../src/lib/random';
import { newState } from '../src/lib/state';
import type { ChapterId, Level, Question, TopicFile } from '../src/lib/types';

const real = buildContent(readdirSync('content').filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`content/${f}`, 'utf8')) as TopicFile));
/** Every kind and level in every chapter, with room to spare. */
const roomy = buildContent(([1, 2, 3, 4, 5] as ChapterId[]).map((chapter): TopicFile => {
  const n = 108, id = `t${chapter}`, facts = Array.from({ length: n }, (_, i) => ({ id: `${id}.f${i}`, title: `f${i}`, text: 'x', importance: 1 as const, emoji: '.' }));
  const types: Question['type'][] = ['single', 'statement', 'multi', 'tf'];
  return { topic: { id, chapter, order: 1, title: id, emoji: '.', summary: 's', story: '', lessons: [{ title: 'all', facts: facts.map(f => f.id) }] }, facts, questions: facts.flatMap((f, i): Question[] => {
    const type = types[i % 4]!, tf = type === 'tf', q = { facts: [f.id], explain: 'e', level: ((Math.floor(i / 4) % 3) + 1) as Level };
    return [{ ...q, id: `${id}.q${i}`, type: 'tf', stem: `plain ${id} ${i}`, options: ['True', 'False'], answer: [0] }, { ...q, id: `${id}.t${i}`, test: true, type, stem: `exam ${id} ${i}`, options: tf ? ['True', 'False'] : ['a', 'b', 'c', 'd', 'e'], answer: type === 'multi' ? [0, 1] : [0] }];
  }) } as TopicFile;
}));
const count = <K extends string | number>(qs: Question[], of: (q: Question) => K, k: string) => qs.filter(q => String(of(q)) === k).length;
const chapters = (c: Content, qs: Question[]) => Object.fromEntries(Object.keys(TEST_CHAPTERS).map(k => [k, count(qs, q => c.topicOf.get(q.facts[0]!)!.chapter, k)]));
/** `n` tests in a row, each remembering what the ones before it showed. */
function series(c: Content, n: number, seed: number): Question[][] {
  const s = newState(1);
  return Array.from({ length: n }, (_, i) => { const qs = composeMock(c, s, seeded(seed * 100 + i)); for (const q of qs) s.questions[q.id] = { n: (s.questions[q.id]?.n ?? 0) + 1, right: 1, last: 1 }; return qs; });
}

describe('how a practice test is made up', () => {
  it('adds up', () => { for (const x of [TEST_CHAPTERS, TEST_TYPES, TEST_LEVELS]) expect(Object.values(x).reduce((a, b) => a + b)).toBe(24); });
  it('meets every aim where there is enough to choose from', () => {
    for (let seed = 0; seed < 10; seed++) for (const qs of series(roomy, 3, seed)) {
      expect(chapters(roomy, qs)).toEqual(TEST_CHAPTERS); expect(qs.every(q => q.test)).toBe(true);
      for (const [k, n] of Object.entries(TEST_TYPES)) expect(count(qs, q => q.type, k)).toBe(n);
      for (const [k, n] of Object.entries(TEST_LEVELS)) expect(Math.abs(count(qs, q => q.level!, k) - n)).toBeLessThanOrEqual(1);
    }
  });
  it('does so with the real questions, and never repeats a fact', () => {
    for (let seed = 0; seed < 12; seed++) {
      const qs = composeMock(real, newState(1), seeded(seed)), facts = qs.flatMap(q => q.facts);
      expect(chapters(real, qs)).toEqual(TEST_CHAPTERS); expect(qs.every(q => q.test)).toBe(true); expect(new Set(facts).size).toBe(facts.length);
      for (const [k, n] of Object.entries(TEST_TYPES)) expect(Math.abs(count(qs, q => q.type, k) - n)).toBeLessThanOrEqual(1);
      for (const [k, n] of Object.entries(TEST_LEVELS)) expect(Math.abs(count(qs, q => q.level!, k) - n)).toBeLessThanOrEqual(3); // the pool is still growing
    }
  });
  it('repeats no question until a chapter runs low', () => {
    const pool = Object.keys(TEST_CHAPTERS).map(ch => [...real.questions.values()].filter(q => q.test && String(real.topicOf.get(q.facts[0]!)!.chapter) === ch).length / TEST_CHAPTERS[Number(ch) as ChapterId]);
    const n = Math.min(12, Math.floor(Math.min(...pool) * 0.6)), all = series(real, n, 7).flat().map(q => q.id);
    expect(n).toBeGreaterThan(5); expect(new Set(all).size).toBe(all.length);
  });
  it('puts the levels in no order', () => {
    const early = Array.from({ length: 40 }, (_, i) => composeMock(roomy, newState(1), seeded(i)).slice(0, 12).filter(q => q.level === 1).length), mean = early.reduce((a, b) => a + b) / 40;
    expect(Math.abs(mean - TEST_LEVELS[1] / 2)).toBeLessThan(1.2);
  });
});
