import type { Content } from './content';
import { applyAnswer, isRight, optionOrder } from './learning';
import { shuffle, uid, type Rng } from './random';
import { addMock, type ActiveMock, type Mock, type State } from './state';
import type { ChapterId, Question } from './types';

export const MOCK_SIZE = 24;
export const MOCK_MINUTES = 45;
export const PASS_RATE = 0.75;
export const passMark = (total: number) => Math.ceil(total * PASS_RATE);

/** Questions per chapter, in proportion to how much testable material each holds; at least one from every chapter. */
export function quotas(c: Content, size = MOCK_SIZE): Map<ChapterId, number> {
  const weight = new Map<ChapterId, number>(), room = new Map<ChapterId, number>();
  for (const f of c.facts.values()) {
    const ch = c.topicOf.get(f.id)!.chapter;
    weight.set(ch, (weight.get(ch) ?? 0) + f.importance);
    room.set(ch, (room.get(ch) ?? 0) + 1); // one question per fact at most
  }
  const total = [...weight.values()].reduce((a, b) => a + b, 0);
  const out = new Map<ChapterId, number>(c.chapters.map(ch => [ch, 0]));
  const target = Math.min(size, [...room.values()].reduce((a, b) => a + b, 0));
  for (let i = 0; i < target; i++) {
    const open = c.chapters.filter(ch => out.get(ch)! < room.get(ch)!);
    const next = open.sort((a, b) => Number(out.get(a)! > 0) - Number(out.get(b)! > 0)
      || (size * weight.get(b)!) / total - out.get(b)! - ((size * weight.get(a)!) / total - out.get(a)!))[0]!;
    out.set(next, out.get(next)! + 1);
  }
  return out;
}

/** Never repeats a question or a fact; within a chapter prefers questions seen least, then spreads across topics. */
export function composeMock(c: Content, s: State, rng: Rng = Math.random, size = MOCK_SIZE): Question[] {
  const picked: Question[] = [], usedFacts = new Set<string>(), usedStems = new Set<string>(), perTopic = new Map<string, number>();
  const take = (pool: Question[], n: number) => {
    const seen = (q: Question) => s.questions[q.id]?.n ?? 0;
    const luck = new Map(pool.map(q => [q, rng() ** (1 / c.facts.get(q.facts[0]!)!.importance)]));
    while (n > 0) {
      let best: Question | null = null, bestScore = -Infinity;
      for (const q of pool) {
        if (q.facts.some(f => usedFacts.has(f)) || usedStems.has(q.stem + q.options.join('|'))) continue;
        const score = -10 * Math.min(seen(q), 50) - (perTopic.get(topicId(q)) ?? 0) * 0.25 + luck.get(q)!;
        if (score > bestScore) { best = q; bestScore = score; }
      }
      if (!best) return;
      picked.push(best);
      best.facts.forEach(f => usedFacts.add(f));
      usedStems.add(best.stem + best.options.join('|'));
      perTopic.set(topicId(best), (perTopic.get(topicId(best)) ?? 0) + 1);
      n--;
    }
  };
  const topicId = (q: Question) => c.topicOf.get(q.facts[0]!)!.id;
  const all = [...c.questions.values()].filter(q => c.topicOf.has(q.facts[0]!));
  for (const [ch, n] of quotas(c, size)) take(all.filter(q => c.topicOf.get(q.facts[0]!)!.chapter === ch), n);
  if (picked.length < size) take(all, size - picked.length); // multi-fact questions can leave a chapter short
  return shuffle(picked, rng);
}

export function startMock(c: Content, s: State, now = Date.now(), rng: Rng = Math.random): State {
  const items = composeMock(c, s, rng).map(q => ({ q: q.id, a: [], order: optionOrder(q, s.settings.shuffle, rng), flag: false }));
  return { ...s, active: { id: uid(), startedAt: now, deadline: now + MOCK_MINUTES * 60e3, cur: 0, items } };
}

export const scoreMock = (c: Content, items: { q: string; a: number[] }[]) => items.filter(i => { const q = c.questions.get(i.q); return q && isRight(q, i.a); }).length;

/** Marks the running mock, files the result and lets the answers inform the review schedule. Safe to call twice. */
export function finishMock(c: Content, s: State, id: string, now = Date.now()): State {
  const m: ActiveMock | null = s.active;
  if (!m || m.id !== id) return s;
  const end = Math.min(now, m.deadline);
  const result: Mock = { id: m.id, at: end, secs: Math.max(0, Math.round((end - m.startedAt) / 1000)), score: scoreMock(c, m.items), items: m.items.map(({ q, a }) => ({ q, a })) };
  let next: State = { ...s, active: null, mocks: addMock(s.mocks, result) };
  for (const i of m.items) {
    const question = c.questions.get(i.q);
    // A blank is not evidence about an unmet fact, but for a taught one it counts as a miss.
    if (question && (i.a.length || question.facts.some(f => s.facts[f]?.m))) next = applyAnswer(next, { question, correct: isRight(question, i.a), source: 'mock' }, now);
  }
  return next;
}
export const missedFacts = (c: Content, m: Mock) => [...new Set(m.items.flatMap(i => { const q = c.questions.get(i.q); return q && !isRight(q, i.a) ? [q.facts[0]!] : []; }))];
