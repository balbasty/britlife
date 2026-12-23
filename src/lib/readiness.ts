import type { Content } from './content';
import { recall } from './learning';
import { MOCK_SIZE, passMark, quotas } from './mock';
import type { State } from './state';
import type { ChapterId, Question } from './types';

const SLIP = 0.03; // misreading or mis-tapping something you do know
const PRIOR = 12; // how many answers' worth of doubt to keep about prior knowledge

/** Chance of getting a question right with no knowledge at all. */
export const guessRate = (q: Question) => (q.type === 'multi' ? 1 / 6 : 1 / q.options.length);

/** P(at least `need` successes) for independent questions with different chances. */
export function atLeast(ps: number[], need: number): number {
  let dist = [1];
  for (const p of ps) {
    const next = new Array<number>(dist.length + 1).fill(0);
    dist.forEach((d, k) => { next[k]! += d * (1 - p); next[k + 1]! += d * p; });
    dist = next;
  }
  return dist.slice(need).reduce((a, b) => a + b, 0);
}

export interface Readiness { enough: boolean; pass: number; expected: number; total: number; answered: number; coverage: number }

/**
 * Chance of passing a typical 24-question test today. Scheduled facts use FSRS's recall estimate plus luck on what is
 * forgotten. Unmet facts use blind guessing, shifted by how well this person has actually answered unmet questions.
 */
export function readiness(c: Content, s: State, now = Date.now()): Readiness {
  const sums = new Map<ChapterId, { p: number; w: number }>();
  let met = 0;
  const guessAll = [...c.questions.values()].reduce((t, q) => t + guessRate(q), 0) / Math.max(1, c.questions.size);
  const unmet = (s.fresh.right + PRIOR * guessAll) / (s.fresh.n + PRIOR);
  for (const f of c.facts.values()) {
    const qs = c.questionsOf.get(f.id)!, guess = qs.reduce((t, q) => t + guessRate(q), 0) / qs.length;
    const m = s.facts[f.id]?.m, r = recall(m, now);
    if (m) met++;
    const ch = c.topicOf.get(f.id)!.chapter, sum = sums.get(ch) ?? { p: 0, w: 0 };
    sum.p += f.importance * (m ? r * (1 - SLIP) + (1 - r) * guess : unmet);
    sum.w += f.importance;
    sums.set(ch, sum);
  }
  const ps = [...quotas(c, MOCK_SIZE)].flatMap(([ch, n]) => new Array<number>(n).fill(sums.get(ch)!.p / sums.get(ch)!.w));
  const answered = Object.values(s.days).reduce((t, d) => t + d.n, 0);
  return {
    enough: s.mocks.some(m => m.items.filter(i => i.a.length).length >= 18) || (met >= 40 && answered >= 60),
    pass: ps.length ? atLeast(ps, passMark(ps.length)) : 0, expected: ps.reduce((a, b) => a + b, 0), total: ps.length, answered, coverage: c.facts.size ? met / c.facts.size : 0,
  };
}
/** The model is rough, so never claim near-certainty or false precision. */
export function readinessLabel(p: number): string {
  return p < 0.05 ? 'under 5%' : p > 0.95 ? 'over 95%' : `about ${Math.round(p * 20) * 5}%`;
}
