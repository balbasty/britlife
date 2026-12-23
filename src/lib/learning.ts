import { Rating, createEmptyCard, fsrs, type Card, type Grade } from 'ts-fsrs';
import type { Content } from './content';
import { shuffle, type Rng } from './random';
import { dayKey, type FactState, type Memory, type State } from './state';
import type { Fact, Question, Topic } from './types';

// Short-term steps are off: misses are repeated inside the session itself, FSRS plans the days between sessions.
const scheduler = fsrs({ request_retention: 0.9, maximum_interval: 365, enable_fuzz: true, enable_short_term: false });

const toCard = (m: Memory): Card => ({ ...createEmptyCard(m.last), due: new Date(m.due), last_review: new Date(m.last), stability: m.s, difficulty: m.d, reps: m.reps, lapses: m.lapses, state: m.st });
const fromCard = (c: Card, now: number): Memory => ({ due: c.due.getTime(), last: now, s: c.stability, d: c.difficulty, reps: c.reps, lapses: c.lapses, st: c.state });

export type Confidence = 'guess' | 'sure' | null;

/** Correct and sure = Good (Easy once it has held up before and the question was not a coin-toss); correct guess = Hard; wrong = Again. */
export function gradeFor(correct: boolean, confidence: Confidence, m?: Memory, options = 4): Grade {
  if (!correct) return Rating.Again;
  if (confidence === 'guess') return Rating.Hard;
  return confidence === 'sure' && options > 2 && m && m.reps >= 2 && m.lapses === 0 ? Rating.Easy : Rating.Good;
}
export function schedule(m: Memory | undefined, grade: Grade, now: number): Memory {
  return fromCard(scheduler.next(m ? toCard(m) : createEmptyCard(now), now, grade).card, now);
}
export function recall(m: Memory | undefined, now: number): number {
  return m ? scheduler.get_retrievability(toCard(m), Math.max(now, m.last), false) : 0;
}

export type Source = 'lesson' | 'pretest' | 'review' | 'practice' | 'mock' | 'retry';
export interface Answered { question: Question; correct: boolean; confidence?: Confidence; source: Source; factId?: string }

/**
 * Records one answer. Only a first attempt reaches FSRS ('retry' and 'pretest' do not). A right answer is ignored by
 * the schedule when the fact was already graded the same day, because repeating it minutes later says little about memory.
 */
export function applyAnswer(s: State, { question: q, correct, confidence = null, source, factId }: Answered, now = Date.now()): State {
  const facts = { ...s.facts };
  const unseen = q.facts.every(id => !facts[id]?.m);
  for (const id of q.facts) {
    const f: FactState = { ...facts[id], lastQ: q.id };
    const graded = source !== 'retry' && source !== 'pretest';
    const target = !correct || !factId || id === factId; // a right answer credits the fact being practised
    const sameDay = f.m && dayKey(f.m.last) === dayKey(now);
    const guessedRightOnNew = correct && !f.m && source === 'mock'; // no lesson, no confidence tap: could be luck
    if (graded && target && !guessedRightOnNew && !(correct && sameDay)) f.m = schedule(f.m, gradeFor(correct, confidence, f.m, q.options.length), now);
    facts[id] = f;
  }
  const seen = s.questions[q.id] ?? { n: 0, right: 0, last: 0 };
  const day = s.days[dayKey(now)] ?? { n: 0, right: 0, learned: 0 };
  const counts = unseen && (source === 'mock' || source === 'practice' || source === 'pretest');
  return {
    ...s, facts,
    questions: { ...s.questions, [q.id]: { n: seen.n + 1, right: seen.right + +correct, last: now } },
    days: { ...s.days, [dayKey(now)]: { ...day, n: day.n + 1, right: day.right + +correct } },
    fresh: counts ? { n: s.fresh.n + 1, right: s.fresh.right + +correct } : s.fresh,
  };
}

export function completeLesson(s: State, ids: string[], now = Date.now()): State {
  const facts = { ...s.facts };
  let added = 0;
  for (const id of ids) {
    const f = facts[id] ?? {};
    if (!f.learned) added++;
    facts[id] = { ...f, learned: f.learned ?? now, m: f.m ?? schedule(undefined, Rating.Good, now) };
  }
  const day = s.days[dayKey(now)] ?? { n: 0, right: 0, learned: 0 };
  return { ...s, facts, days: { ...s.days, [dayKey(now)]: { ...day, learned: day.learned + added } } };
}

export const lessonDone = (s: State, ids: string[]) => ids.every(id => s.facts[id]?.learned);
export function nextLesson(c: Content, s: State, after?: Topic): { topic: Topic; index: number } | null {
  const order = after ? [after, ...c.topics.filter(t => t !== after)] : c.topics;
  for (const topic of order) {
    const index = topic.lessons.findIndex(l => !lessonDone(s, l.facts));
    if (index >= 0) return { topic, index };
  }
  return null;
}

/** Due by the end of today: nobody should have to come back at 9.40pm because that is when a card ripens. */
export function dueFacts(c: Content, s: State, now = Date.now()): Fact[] {
  const today = dayKey(now);
  return [...c.facts.values()]
    .filter(f => { const m = s.facts[f.id]?.m; return m && (m.due <= now || dayKey(m.due) === today); })
    .sort((a, b) => recall(s.facts[a.id]!.m, now) - recall(s.facts[b.id]!.m, now));
}
export function nextDue(c: Content, s: State, now = Date.now()): number | null {
  const later = [...c.facts.keys()].map(id => s.facts[id]?.m?.due ?? 0).filter(t => t > now);
  return later.length ? Math.min(...later) : null;
}

/** Orders items so neighbours come from different groups whenever that is possible. */
export function interleave<T>(items: T[], group: (x: T) => string): T[] {
  const left = items.slice(), out: T[] = [];
  while (left.length) {
    const prev = out.length ? group(out[out.length - 1]!) : null;
    const counts = new Map<string, number>();
    for (const x of left) counts.set(group(x), (counts.get(group(x)) ?? 0) + 1);
    // A group about to outnumber everything else has to go now, or it will bunch up at the end.
    const crowded = [...counts].find(([g, n]) => g !== prev && n > left.length / 2)?.[0];
    let i = left.findIndex(x => (crowded ? group(x) === crowded : group(x) !== prev));
    if (i < 0) i = 0;
    out.push(...left.splice(i, 1));
  }
  return out;
}

/** A question on this fact: not the one shown last, then the least used. */
export function pickQuestion(c: Content, s: State, factId: string, avoid?: string, rng: Rng = Math.random): Question {
  const all = c.questionsOf.get(factId)!;
  const last = avoid ?? s.facts[factId]?.lastQ;
  const pool = all.length > 1 ? all.filter(q => q.id !== last) : all;
  return shuffle(pool, rng).sort((a, b) => (s.questions[a.id]?.n ?? 0) - (s.questions[b.id]?.n ?? 0))[0]!;
}

export interface Item { factId: string; q: Question; order: number[] }
export function makeItem(c: Content, s: State, factId: string, avoid?: string, rng: Rng = Math.random): Item {
  const q = pickQuestion(c, s, factId, avoid, rng);
  return { factId, q, order: optionOrder(q, s.settings.shuffle, rng) };
}
export function optionOrder(q: Question, mix: boolean, rng: Rng = Math.random): number[] {
  const plain = q.options.map((_, i) => i);
  return mix && q.type !== 'tf' ? shuffle(plain, rng) : plain;
}
export const isRight = (q: Question, a: readonly number[]) => a.length === q.answer.length && q.answer.every(i => a.includes(i));

export interface Mastery { topic: Topic; total: number; started: number; learned: number; score: number }
/** Strength of a theme: chance of recalling each fact now, weighted by how often it is tested; unmet facts count as zero. */
export function mastery(c: Content, s: State, now = Date.now()): Mastery[] {
  return c.topics.map(topic => {
    const facts = c.factsOf.get(topic.id)!;
    let sum = 0, weight = 0, started = 0, learned = 0;
    for (const f of facts) {
      const st = s.facts[f.id];
      weight += f.importance;
      sum += f.importance * recall(st?.m, now);
      if (st?.m) started++;
      if (st?.learned) learned++;
    }
    return { topic, total: facts.length, started, learned, score: weight ? sum / weight : 0 };
  });
}
/** Themes already begun, weakest first; if nothing is begun there is no evidence of weakness, so course order. */
export function weakest(ms: Mastery[]): Mastery[] {
  const begun = ms.filter(m => m.started > 0).sort((a, b) => a.score - b.score);
  return begun.length ? begun : ms;
}

/** Facts for a mixed quiz, interleaved across themes: mostly the shakiest of those met, with a few new ones mixed in. */
export function practiceFacts(c: Content, s: State, topicIds: string[], n: number, now = Date.now(), rng: Rng = Math.random): string[] {
  const pool = topicIds.flatMap(id => c.factsOf.get(id) ?? []);
  const need = (f: Fact) => { const m = s.facts[f.id]?.m; return m ? 1.2 - recall(m, now) : 0.25; };
  const ranked = pool.map(f => ({ f, k: rng() ** (1 / (f.importance * need(f))) })).sort((a, b) => b.k - a.k);
  return interleave(ranked.slice(0, n).map(x => x.f), f => c.topicOf.get(f.id)!.id).map(f => f.id);
}
