import type { Content } from './content';
import { isRight, recall, shownCount } from './learning';
import { MOCK_SIZE, passMark, quotas } from './mock';
import type { State } from './state';
import type { Level, Question } from './types';

/** What a real test is expected to look like. Practice tests here are set a little harder. Chapters are shared out as they are in those. */
export const REAL_LEVELS: Record<Level, number> = { 1: 0.65, 2: 0.33, 3: 0.02 };
export const REAL_TYPES: Record<Question['type'], number> = { single: 0.31, statement: 0.24, multi: 0.23, tf: 0.22 };

const LEVEL_LIST = [1, 2, 3] as const;
const EASE: Record<Level, number> = { 1: 1.3, 2: 0, 3: -1.3 }; // in logits: how much sooner an easy question is known than a medium one
const PRIOR = 12; // how many answers' worth of doubt to keep about each ability
const NEW_ABILITY = 0.05, KEPT_ABILITY = 0.95; // the share of medium questions known before there is evidence: on facts not met, and on facts met
const FADE = 0.8 ** (1 / 24); // each later practice answer takes this off an earlier one, so a test counts four fifths of the one after it
const LUCK = REAL_TYPES.single / 4 + REAL_TYPES.multi / 6 + (REAL_TYPES.statement + REAL_TYPES.tf) / 2; // the share of a real test that blind guessing gets right
const DAY = 86400e3;

/** Chance of getting a question right with no knowledge at all. */
export const guessRate = (q: Question) => (q.type === 'multi' ? 1 / 6 : 1 / shownCount(q));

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

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
/** Chance of knowing the answer at this level, for a person of this ability. */
const knows = (ability: number, level: Level) => sigmoid(ability + EASE[level]);
const lucky = (know: number, guess: number) => guess + (1 - guess) * know;

/** One answer, or several alike. Without a level it could have been any, in the shares given. */
interface Evidence { right: number; wrong: number; guess: number; level?: Level }
/** How likely each ability is, given a starting guess and some answers. A plain grid: no fitting that could go astray. */
function abilities(start: number, from: number, to: number, evidence: Evidence[], share: Record<Level, number>): { at: number; p: number }[] {
  const grid = Array.from({ length: 31 }, (_, i) => from + ((to - from) * i) / 30);
  const usual = lucky(start, LUCK), prior: Evidence = { right: PRIOR * usual, wrong: PRIOR * (1 - usual), guess: LUCK, level: 2 };
  const logs = grid.map(at => {
    let sum = 0;
    for (const e of [prior, ...evidence]) {
      const p = lucky(e.level ? knows(at, e.level) : LEVEL_LIST.reduce((t, l) => t + share[l] * knows(at, l), 0), e.guess);
      sum += e.right * Math.log(p) + e.wrong * Math.log(1 - p);
    }
    return sum;
  });
  const top = Math.max(...logs), ps = logs.map(l => Math.exp(l - top)), total = ps.reduce((a, b) => a + b, 0);
  return grid.map((at, i) => ({ at, p: ps[i]! / total }));
}

/**
 * How well a fact is held: FSRS's recall a day after it last came up, as knowing it minutes later says little. One that has
 * only been missed so far (FSRS gives it less than a day) is not held at all.
 */
const held = (s: State, id: string, now: number) => { const m = s.facts[id]?.m; return m && m.s >= 1 ? recall(m, Math.max(now, m.last + DAY)) : 0; };

/** The answers that say something about this person: first ones on facts not met, and practice tests, the latest counting most. */
function answersOf(c: Content, s: State): { fresh: Evidence[]; kept: Evidence[]; share: Record<Level, number> } {
  const ordinary = [...c.questions.values()].filter(q => !q.test), count = (l: Level) => ordinary.filter(q => (q.level ?? 2) === l);
  const guess = (qs: Question[]) => qs.reduce((t, q) => t + guessRate(q), 0) / Math.max(1, qs.length);
  const share = Object.fromEntries(LEVEL_LIST.map(l => [l, count(l).length / Math.max(1, ordinary.length)])) as Record<Level, number>;
  const fresh: Evidence[] = [], kept: Evidence[] = [], rest = { ...s.fresh };
  s.fresh.levels?.forEach(({ n, right }, i) => { rest.n -= n; rest.right -= right; const level = LEVEL_LIST[i]!; if (n) fresh.push({ right, wrong: n - right, level, guess: guess(count(level)) }); });
  if (rest.n > 0) fresh.push({ right: rest.right, wrong: rest.n - rest.right, guess: guess(ordinary) });
  const since = { fresh: 0, kept: 0 };
  for (const m of s.mocks.slice().sort((a, b) => b.at - a.at)) {
    if (m.items.some(i => !i.order)) continue; // from before version 3: those answers are in `fresh` already
    const seen = { fresh: 0, kept: 0 };
    for (const i of m.items) {
      const q = c.questions.get(i.q), pool = i.met ? 'kept' : 'fresh';
      if (!q || (!i.a.length && !i.met)) continue; // a blank on something never taught says nothing
      const right = isRight(q, i.a), w = FADE ** since[pool];
      (i.met ? kept : fresh).push({ right: right ? w : 0, wrong: right ? 0 : w, level: q.level ?? 2, guess: guessRate(q) });
      seen[pool]++;
    }
    since.fresh += seen.fresh; since.kept += seen.kept;
  }
  return { fresh, kept, share };
}

export interface Readiness { enough: boolean; pass: number; expected: number; total: number; answered: number; coverage: number }

/**
 * Chance of passing a real 24-question test today. Two abilities are worked out from the answers so far, allowing for each
 * question's level and for luck: how much this person knows of facts not met here, and how well facts met here stand up in
 * a test. A question then comes down to the second if FSRS expects the fact to be remembered, and to the first if not, so
 * a fading memory costs less on an easy question than on a hard one. The answer is averaged over every ability that fits,
 * so few answers mean a cautious estimate.
 */
export function readiness(c: Content, s: State, now = Date.now()): Readiness {
  const sums = new Map<number, { held: number; w: number }>();
  let met = 0;
  for (const f of c.facts.values()) {
    const ch = c.topicOf.get(f.id)!.chapter, sum = sums.get(ch) ?? { held: 0, w: 0 };
    if (s.facts[f.id]?.m) met++;
    sum.held += f.importance * held(s, f.id, now); sum.w += f.importance;
    sums.set(ch, sum);
  }
  const chapters = [...quotas(c, MOCK_SIZE)].filter(([, n]) => n).map(([ch, n]) => ({ n, held: sums.get(ch)!.held / sums.get(ch)!.w }));
  const total = chapters.reduce((t, x) => t + x.n, 0), need = passMark(total);
  const answers = answersOf(c, s), real = (at: number) => LEVEL_LIST.reduce((t, l) => t + REAL_LEVELS[l] * knows(at, l), 0);
  const unmet = abilities(NEW_ABILITY, -7, 5, answers.fresh, answers.share), kept = abilities(KEPT_ABILITY, -3, 7, answers.kept, answers.share);
  let pass = 0, expected = 0;
  if (total) for (const a of unmet) for (const b of kept) {
    const weight = a.p * b.p; if (weight < 1e-6) continue;
    const ps = chapters.flatMap(x => new Array<number>(x.n).fill(lucky(x.held * real(b.at) + (1 - x.held) * real(a.at), LUCK)));
    pass += weight * atLeast(ps, need); expected += weight * ps.reduce((t, p) => t + p, 0);
  }
  const answered = Object.values(s.days).reduce((t, d) => t + d.n, 0);
  return {
    enough: s.mocks.some(m => m.items.filter(i => i.a.length).length >= 18) || (met >= 40 && answered >= 60),
    pass, expected, total, answered, coverage: c.facts.size ? met / c.facts.size : 0,
  };
}
/** The model is rough, so never claim near-certainty or false precision. */
export function readinessLabel(p: number): string {
  return p < 0.05 ? 'under 5%' : p > 0.95 ? 'over 95%' : `about ${Math.round(p * 20) * 5}%`;
}
