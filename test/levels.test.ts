import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import files from './fixture';
import { buildContent } from '../src/lib/content';
import { applyAnswer, factsAt, fitOrder, levelNamed, makeItem, optionOrder, pickQuestion, practiceFacts, shownCount } from '../src/lib/learning';
import { seenOptions } from '../src/lib/mock';
import { seeded } from '../src/lib/random';
import { guessRate } from '../src/lib/readiness';
import { newState } from '../src/lib/state';
import type { Question, TopicFile } from '../src/lib/types';

const c = buildContent(files), s = newState(1), ids = [...c.facts.keys()], topics = c.topics.map(t => t.id);
const q = (type: Question['type'], n: number, answer: number[]): Question => ({ id: 'a.q1', facts: ['a.x'], type, stem: 's', options: Array.from({ length: n }, (_, i) => `o${i}`), answer, explain: 'e' });

describe('spare wrong options', () => {
  it('always shows the right ones and draws the rest', () => {
    for (const [type, n, answer, shown] of [['single', 8, [2], 4], ['multi', 7, [0, 6], 4], ['statement', 5, [1], 2], ['single', 4, [3], 4], ['tf', 2, [1], 2]] as const) {
      const x = q(type, n, [...answer]), drawn = new Set<number>();
      expect(shownCount(x)).toBe(shown);
      for (let i = 0; i < 60; i++) {
        const o = optionOrder(x, true, seeded(i));
        expect(o).toHaveLength(shown); expect(new Set(o).size).toBe(shown); for (const a of answer) expect(o).toContain(a);
        o.forEach(k => drawn.add(k));
        const fixed = optionOrder(x, false, seeded(i)); expect(fixed).toEqual([...fixed].sort((a, b) => a - b)); expect(fixed).toHaveLength(shown);
      }
      expect(drawn.size).toBe(n);
    }
    expect(optionOrder(q('tf', 2, [1]), true, seeded(4))).toEqual([0, 1]);
  });
  it('judges luck by what is on screen', () => {
    expect(guessRate(q('statement', 5, [0]))).toBe(1 / 2); expect(guessRate(q('single', 8, [0]))).toBe(1 / 4); expect(guessRate(q('multi', 8, [0, 1]))).toBe(1 / 6);
  });
  it('mends a saved order when an update has changed the question', () => {
    const x = q('single', 5, [4]);
    expect(fitOrder(x, [1, 4, 0, 2])).toEqual([1, 4, 0, 2]);
    expect(fitOrder(x, [1, 3, 0, 2])).toEqual([1, 3, 0, 4]);
    for (const o of [[7, 6, 5, 4], [0, 1, 2, 3], [5, 6]]) { const m = fitOrder(x, o); expect(m).toHaveLength(4); expect(new Set(m).size).toBe(4); expect(m).toContain(4); expect(m.every(i => i < 5)).toBe(true); }
  });
  it('shows afterwards what was on screen, or else the right ones and any chosen', () => {
    const x = q('single', 8, [3]);
    expect(seenOptions(x, { q: '', a: [6], order: [6, 0, 3, 5] })).toEqual([6, 0, 3, 5]);
    expect(seenOptions(x, { q: '', a: [6] })).toEqual([3, 6]); expect(seenOptions(x, { q: '', a: [] })).toEqual([3]);
    expect(seenOptions(x, { q: '', a: [], order: [9, 3, 1] })).toEqual([3, 1]);
  });
});

describe('questions kept for practice tests', () => {
  it('are never picked for a lesson, review or quiz', () => {
    const kept = [...c.questions.values()].filter(x => x.test);
    expect(kept.length).toBeGreaterThan(20);
    expect([...c.questionsOf.values()].flat().some(x => x.test)).toBe(false);
    for (const id of ids) for (let i = 0; i < 5; i++) expect(makeItem(c, s, id).q.test).toBeUndefined();
    const t = kept[0]!, after = applyAnswer({ ...s, facts: { [t.facts[0]!]: { lastQ: 'one.q1' } } }, { question: t, correct: false, source: 'mock' }, 5);
    expect(after.facts[t.facts[0]!]!.lastQ).toBe('one.q1');
  });
  it('do not make a fact testable by themselves', () => {
    const f = structuredClone(files[0]) as TopicFile; f.questions = f.questions.filter(x => x.test || !x.facts.includes('one.fact-1'));
    expect(buildContent([f]).facts.has('one.fact-1')).toBe(false);
  });
});

describe('levels', () => {
  it('are read from an address, or not at all', () => { expect(['easy', 'medium', 'hard', 'Hard', '3', '__proto__', ''].map(levelNamed)).toEqual([1, 2, 3, null, null, null, null]); });
  it('limit a quiz to that level and nothing else', () => {
    for (const level of [1, 2, 3] as const) {
      const all = factsAt(c, topics, level), got = practiceFacts(c, s, topics, 500, 1, seeded(level), level);
      expect(new Set(got)).toEqual(new Set(all.map(f => f.id))); expect(all.length).toBeLessThan(ids.length);
      for (const id of got) for (let i = 0; i < 4; i++) { const item = makeItem(c, s, id, undefined, seeded(i), level); expect(item.q.level).toBe(level); expect(makeItem(c, s, id, item.q.id, seeded(i), item.level).q.level).toBe(level); }
    }
    expect(factsAt(c, topics)).toHaveLength(ids.length); expect(practiceFacts(c, s, [], 10, 1, seeded(1), 1)).toEqual([]);
  });
  it('do not order the questions', () => {
    const order = new Set(Array.from({ length: 12 }, (_, i) => practiceFacts(c, s, topics, 20, 1, seeded(i)).map(id => pickQuestion(c, s, id, undefined, seeded(i)).level).join('')));
    expect(order.size).toBe(12);
  });
  it('can be missing while content is being written', () => {
    const bare = buildContent((files as TopicFile[]).map(f => ({ ...f, questions: f.questions.map(({ level: _, ...x }) => x) })));
    expect(bare.facts.size).toBe(c.facts.size); expect(factsAt(bare, topics, 2)).toEqual([]);
  });
});

describe('checking content', () => {
  const run = (change: (f: TopicFile) => void) => {
    const f = structuredClone(files[1]) as TopicFile, dir = mkdtempSync(join(tmpdir(), 'content-')), file = join(dir, 'two.json');
    for (const x of f.facts) { delete x.image; delete x.note; }
    for (const x of f.questions.filter(y => y.type === 'multi' && !y.test)) x.stem = 'Which TWO?';
    for (const x of f.questions.filter(y => y.type === 'multi')) x.stem = x.stem.replace('which TWO', 'Which TWO');
    f.topic.lessons = [{ title: 'all', facts: f.facts.map(x => x.id) }];
    change(f); writeFileSync(file, JSON.stringify(f));
    try { execFileSync(process.execPath, ['scripts/validate-content.mjs', file], { encoding: 'utf8', stdio: 'pipe' }); return ''; } catch (e) { return String((e as { stderr: string }).stderr); } finally { rmSync(dir, { recursive: true }); }
  };
  it('accepts one good file by itself', () => expect(run(() => {})).toBe(''));
  it.each<[string, (f: TopicFile) => void, RegExp]>([
    ['no level', f => { delete f.questions[0]!.level; }, /level two\.q1/], ['a test question under an ordinary id', f => { f.questions[0]!.test = true; }, /id two\.q1/], ['an ordinary question under a test id', f => { delete f.questions.find(x => x.test)!.test; }, /id two\.t1/],
    ['nine options', f => { f.questions[0]!.options.push('a', 'b', 'c', 'd', 'e'); }, /malformed two\.q1/], ['a test question without spares', f => { const x = f.questions.find(y => y.test)!; x.options = x.options.slice(0, 4); }, /spare/], ['the same option twice', f => { f.questions[0]!.options.push('VALUE 0'); }, /malformed two\.q1/],
    ['an empty tip', f => { f.facts[0]!.hook = ''; }, /empty tip/], ['only a test question for a fact', f => { f.questions = f.questions.filter(x => x.test || !x.facts.includes('two.fact-1')); }, /two\.fact-1 needs more/],
  ])('refuses %s', (_, spoil, says) => expect(run(spoil)).toMatch(says));
});
