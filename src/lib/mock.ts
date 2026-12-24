import type { Content } from './content';
import { applyAnswer, isRight, optionOrder } from './learning';
import { shuffle, uid, type Rng } from './random';
import { addMock, type ActiveMock, type Mock, type MockItem, type State } from './state';
import type { ChapterId, Level, Question } from './types';

export const MOCK_SIZE = 24;
export const MOCK_MINUTES = 45;
export const PASS_RATE = 0.75;
export const passMark = (total: number) => Math.ceil(total * PASS_RATE);

/** How a practice test of 24 questions is made up. Chapters are kept to; types and levels are aims. */
export const TEST_CHAPTERS: Record<ChapterId, number> = { 1: 1, 2: 1, 3: 8, 4: 7, 5: 7 };
export const TEST_TYPES: Record<Question['type'], number> = { single: 7, statement: 6, multi: 6, tf: 5 };
export const TEST_LEVELS: Record<Level, number> = { 1: 10, 2: 11, 3: 3 };

/** Questions per chapter. Where a chapter is missing or has too few facts, the others make up for it in proportion. */
export function quotas(c: Content, size = MOCK_SIZE): Map<ChapterId, number> {
  const room = new Map<ChapterId, number>(c.chapters.map(ch => [ch, 0]));
  for (const f of c.facts.values()) { const ch = c.topicOf.get(f.id)!.chapter; room.set(ch, room.get(ch)! + 1); } // one question per fact at most
  const total = c.chapters.reduce((n, ch) => n + TEST_CHAPTERS[ch], 0);
  const out = new Map<ChapterId, number>(c.chapters.map(ch => [ch, 0]));
  const target = Math.min(size, [...room.values()].reduce((a, b) => a + b, 0)), short = (ch: ChapterId) => (size * TEST_CHAPTERS[ch]) / total - out.get(ch)!;
  for (let i = 0; i < target; i++) {
    const next = c.chapters.filter(ch => out.get(ch)! < room.get(ch)!).sort((a, b) => Number(out.get(a)! > 0) - Number(out.get(b)! > 0) || short(b) - short(a))[0]!;
    out.set(next, out.get(next)! + 1);
  }
  return out;
}

const tally = <K>(items: K[]) => { const n = new Map<K, number>(); for (const x of items) n.set(x, (n.get(x) ?? 0) + 1); return n; };
/**
 * Draws on the questions kept for practice tests, and on ordinary ones only where those cannot fill a chapter. What matters
 * most comes first: no fact twice, the chapters, questions seen least, then the types, the levels, and a spread of topics.
 */
export function composeMock(c: Content, s: State, rng: Rng = Math.random, size = MOCK_SIZE): Question[] {
  const topic = (q: Question) => c.topicOf.get(q.facts[0]!)!, seen = (q: Question) => s.questions[q.id]?.n ?? 0, look = (q: Question) => q.stem + q.options.join('|');
  const pools = new Map<string, Question[]>(), pool = (ch: ChapterId, test?: true) => pools.get(`${ch}${!!test}`) ?? [];
  // Shuffled so that facts tested more often tend to come first.
  const all = [...c.questions.values()].filter(q => c.topicOf.has(q.facts[0]!)).map(q => ({ q, k: rng() ** (1 / c.facts.get(q.facts[0]!)!.importance) })).sort((a, b) => b.k - a.k).map(x => x.q);
  for (const q of all) { const key = `${topic(q).chapter}${!!q.test}`; pools.set(key, [...(pools.get(key) ?? []), q]); }
  const picked: Question[] = [];
  const clash = (q: Question, but?: Question) => picked.some(p => p !== but && (p === q || p.facts.some(f => q.facts.includes(f)) || look(p) === look(q)));
  const take = (from: Question[], n: number): number => { // how many are still wanted
    for (const q of from.slice().sort((a, b) => seen(a) - seen(b))) { if (n <= 0) break; if (!clash(q)) { picked.push(q); n--; } }
    return n;
  };
  for (const [ch, n] of quotas(c, size)) take(pool(ch), take(pool(ch, true), n));
  take(all.filter(q => !q.test), take(all.filter(q => q.test), size - picked.length)); // questions on several facts can leave a chapter short

  // Then swaps within a chapter and pool, never for one seen more often, as long as they bring the make-up closer.
  const off = () => {
    const types = tally(picked.map(q => q.type)), levels = tally(picked.map(q => q.level)), part = picked.length / MOCK_SIZE, far = (n = 0, aim: number) => (n - aim * part) ** 2;
    return 1e6 * (Object.keys(TEST_TYPES) as Question['type'][]).reduce((t, k) => t + far(types.get(k), TEST_TYPES[k]), 0)
      + 1e3 * ([1, 2, 3] as const).reduce((t, k) => t + far(levels.get(k), TEST_LEVELS[k]), 0) + [...tally(picked.map(q => topic(q).id)).values()].reduce((t, n) => t + n * n, 0);
  };
  let now = off();
  for (let better = true, round = 0; better && round < 20; round++) {
    better = false;
    for (let i = 0; i < picked.length; i++) {
      const old = picked[i]!;
      const tried = new Set<string>(); // questions alike in every way that counts here come to the same
      let best = old;
      for (const q of pool(topic(old).chapter, old.test)) {
        const like = `${q.type}${q.level}${topic(q).id}`;
        if (tried.has(like) || seen(q) > seen(best) || clash(q, picked[i])) continue;
        tried.add(like);
        picked[i] = q;
        const then = off();
        if (then < now - 1e-6) { now = then; best = q; better = true; } else picked[i] = best;
      }
    }
  }
  return shuffle(picked, rng);
}

export function startMock(c: Content, s: State, now = Date.now(), rng: Rng = Math.random): State {
  const items = composeMock(c, s, rng).map(q => ({ q: q.id, a: [], order: optionOrder(q, s.settings.shuffle, rng), flag: false }));
  return { ...s, active: { id: uid(), startedAt: now, deadline: now + MOCK_MINUTES * 60e3, cur: 0, items } };
}

/** What to show of a marked question: the options that were on screen, or if that was not kept, the right ones and any chosen. */
export function seenOptions(q: Question, { a, order }: MockItem): number[] {
  const own = [...q.answer, ...a].sort((x, y) => x - y);
  return [...new Set(order ? [...order, ...own] : own)].filter(i => i in q.options);
}
export const scoreMock = (c: Content, items: { q: string; a: number[] }[]) => items.filter(i => { const q = c.questions.get(i.q); return q && isRight(q, i.a); }).length;

/** Marks the running mock, files the result and lets the answers inform the review schedule. Safe to call twice. */
export function finishMock(c: Content, s: State, id: string, now = Date.now()): State {
  const m: ActiveMock | null = s.active;
  if (!m || m.id !== id) return s;
  const end = Math.min(now, m.deadline);
  const result: Mock = { id: m.id, at: end, secs: Math.max(0, Math.round((end - m.startedAt) / 1000)), score: scoreMock(c, m.items),
    items: m.items.map(({ q, a, order }) => ({ q, a, order, ...(c.questions.get(q)?.facts.some(f => (s.facts[f]?.m?.s ?? 0) >= 1) ? { met: true as const } : {}) })) };
  let next: State = { ...s, active: null, mocks: addMock(s.mocks, result) };
  for (const i of m.items) {
    const question = c.questions.get(i.q);
    // A blank is not evidence about an unmet fact, but for a taught one it counts as a miss.
    if (question && (i.a.length || question.facts.some(f => s.facts[f]?.m))) next = applyAnswer(next, { question, correct: isRight(question, i.a), source: 'mock' }, now);
    else if (question) { const seen = next.questions[i.q] ?? { n: 0, right: 0, last: 0 }; next = { ...next, questions: { ...next.questions, [i.q]: { ...seen, n: seen.n + 1, last: now } } }; } // still shown, so the next test prefers others
  }
  return next;
}
/** Practised afterwards with ordinary questions on the same facts. */
export const missedFacts = (c: Content, m: Mock) => [...new Set(m.items.flatMap(i => { const q = c.questions.get(i.q); return q && !isRight(q, i.a) ? [q.facts[0]!] : []; }))];
