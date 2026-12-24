import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import files from './fixture';
import { buildContent } from '../src/lib/content';
import { applyAnswer, completeLesson, dueFacts, gradeFor, interleave, isRight, lessonDone, makeItem, mastery, nextLesson, pickQuestion, practiceFacts, recall, schedule, weakest } from '../src/lib/learning';
import { composeMock, finishMock, missedFacts, passMark, quotas, startMock } from '../src/lib/mock';
import { atLeast, readiness, readinessLabel } from '../src/lib/readiness';
import { contrastSets, matchUp, maskedClue, whichOne } from '../src/lib/mixups';
import { cluster, mapRound, spots } from '../src/lib/places';
import { evenPosition, eraOf, orderingRound, truePosition, yearText, datedFacts } from '../src/lib/timeline';
import { onMap, project } from '../src/lib/grid';
import { seeded, shuffle } from '../src/lib/random';
import { dayKey, newState, type State } from '../src/lib/state';
import type { Fact, TopicFile } from '../src/lib/types';

const c = buildContent(files), DAY = 86400e3, NOW = new Date(2026, 5, 15, 12).getTime();
const q = (id: string) => c.questions.get(id)!;

describe('content', () => {
  it('leaves out broken topics, questions and untestable facts', () => {
    const good = structuredClone(files[0]) as TopicFile;
    good.questions = good.questions.filter(x => !x.facts.includes('one.fact-0'));
    good.questions.push({ ...good.questions[0]!, id: 'one.q99', facts: ['one.nope'] });
    const b = buildContent([null, {}, { topic: { id: 'x', chapter: 9, lessons: [] }, facts: [], questions: [] }, good]);
    expect(b.topics).toHaveLength(1);
    expect(b.facts.has('one.fact-0')).toBe(false);
    expect(b.questions.has('one.q99')).toBe(false);
    expect(b.topics[0]!.lessons[0]!.facts).not.toContain('one.fact-0');
  });
});

describe('grading and scheduling', () => {
  it('maps correctness and confidence to grades', () => {
    expect(gradeFor(false, 'sure')).toBe(Rating.Again);
    expect(gradeFor(true, 'guess')).toBe(Rating.Hard);
    expect(gradeFor(true, null)).toBe(Rating.Good);
    expect(gradeFor(true, 'sure')).toBe(Rating.Good);
    const m = { ...schedule(undefined, Rating.Good, NOW), reps: 3 };
    expect(gradeFor(true, 'sure', m)).toBe(Rating.Easy);
    expect(gradeFor(true, 'sure', m, 2)).toBe(Rating.Good);
  });
  it('spaces good answers further apart and brings misses back sooner', () => {
    const a = schedule(undefined, Rating.Good, NOW), later = a.due;
    const good = schedule(a, Rating.Good, later), hard = schedule(a, Rating.Hard, later), again = schedule(a, Rating.Again, later);
    expect(a.due).toBeGreaterThanOrEqual(NOW + DAY);
    expect(good.due - later).toBeGreaterThan(a.due - NOW);
    expect(good.s).toBeGreaterThan(hard.s);
    expect(hard.s).toBeGreaterThan(again.s);
    expect(again.lapses).toBe(1);
    expect(recall(a, NOW)).toBeCloseTo(1);
    expect(recall(a, later + 30 * DAY)).toBeLessThan(0.9);
    expect(recall(undefined, NOW)).toBe(0);
  });
  it('counts only first attempts, once a day', () => {
    let s = applyAnswer(newState(NOW), { question: q('one.q1'), correct: true, source: 'lesson', factId: 'one.fact-0' }, NOW);
    const m = s.facts['one.fact-0']!.m;
    s = applyAnswer(s, { question: q('one.q1'), correct: false, source: 'retry', factId: 'one.fact-0' }, NOW + 1000);
    s = applyAnswer(s, { question: q('one.q2'), correct: true, source: 'practice', factId: 'one.fact-0' }, NOW + 2000);
    expect(s.facts['one.fact-0']!.m).toEqual(m);
    expect(s.facts['one.fact-0']!.lastQ).toBe('one.q2');
    expect(s.days[dayKey(NOW)]).toMatchObject({ n: 3, right: 2 });
    s = applyAnswer(s, { question: q('one.q1'), correct: false, source: 'practice', factId: 'one.fact-0' }, NOW + 3000);
    expect(s.facts['one.fact-0']!.m!.lapses).toBe(1);
  });
  it('finishes lessons, finds the next one, and brings facts back when due', () => {
    let s = newState(NOW);
    const l = nextLesson(c, s)!, ids = l.topic.lessons[l.index]!.facts;
    expect(l.topic.id).toBe('one');
    s = completeLesson(s, ids, NOW);
    expect(lessonDone(s, ids)).toBe(true);
    expect(nextLesson(c, s)!.topic.id).toBe('two');
    expect(dueFacts(c, s, NOW)).toHaveLength(0);
    expect(dueFacts(c, s, NOW + 30 * DAY)).toHaveLength(ids.length);
    expect(s.days[dayKey(NOW)]!.learned).toBe(ids.length);
    expect(completeLesson(s, ids, NOW).days[dayKey(NOW)]!.learned).toBe(ids.length);
  });
  it('avoids the question shown last and remembers option order rules', () => {
    const s = newState(NOW);
    s.facts['one.fact-1'] = { lastQ: 'one.q3' };
    for (let i = 0; i < 10; i++) expect(pickQuestion(c, s, 'one.fact-1').id).toBe('one.q4');
    expect(makeItem(c, s, 'one.fact-1').order).toEqual([0, 1]); // True stays before False
    expect(isRight(q('one.q2'), [2, 0])).toBe(true);
    expect(isRight(q('one.q2'), [0])).toBe(false);
  });
  it('interleaves whenever it can', () => {
    const out = interleave(['a1', 'a2', 'a3', 'b1', 'b2', 'c1'], x => x[0]!);
    expect(out).toHaveLength(6);
    expect(out.some((x, i) => i > 0 && x[0] === out[i - 1]![0])).toBe(false);
    expect(interleave(['a1', 'a2'], x => x[0]!)).toHaveLength(2);
  });
  it('ranks the weakest started theme first and practises only chosen themes', () => {
    let s = completeLesson(newState(NOW), c.topics[0]!.lessons[0]!.facts, NOW);
    s = completeLesson(s, c.topics[2]!.lessons[0]!.facts, NOW);
    const ms = mastery(c, s, NOW);
    expect(ms[0]!.score).toBeCloseTo(1);
    expect(weakest(ms).map(m => m.topic.id)).toEqual(['three-a', 'one']);
    const ids = practiceFacts(c, s, ['four', 'five'], 10, NOW, seeded(1));
    expect(new Set(ids).size).toBe(10);
    expect(ids.every(i => /^(four|five)\./.test(i))).toBe(true);
  });
});

describe('practice test', () => {
  it('shares 24 questions out by chapter weight', () => {
    const share = quotas(c);
    expect([...share.values()].reduce((a, b) => a + b)).toBe(24);
    expect([...share.values()].every(n => n >= 1)).toBe(true);
    expect(share.get(3)!).toBeGreaterThan(share.get(4)!);
  });
  it('never repeats a question or fact and prefers unseen questions', () => {
    for (let seed = 0; seed < 30; seed++) {
      const qs = composeMock(c, newState(NOW), seeded(seed));
      expect(new Set(qs.map(x => x.id)).size).toBe(24);
      expect(new Set(qs.flatMap(x => x.facts)).size).toBe(24);
    }
    const s = newState(NOW), seen = [...composeMock(c, s, seeded(1))], roomy = (x: { facts: string[] }) => c.topicOf.get(x.facts[0]!)!.chapter === 3; // the one chapter with enough to choose from
    for (const x of seen) s.questions[x.id] = { n: 1, right: 1, last: NOW };
    expect(composeMock(c, s, seeded(3)).filter(roomy).some(x => seen.includes(x))).toBe(false);
  });
  it('draws on the questions kept for tests, and on ordinary ones only where those run out', () => {
    const share = quotas(c), chapter = (x: { facts: string[] }) => c.topicOf.get(x.facts[0]!)!.chapter;
    for (let seed = 0; seed < 20; seed++) {
      const qs = composeMock(c, newState(NOW), seeded(seed));
      for (const [ch, n] of share) expect(qs.filter(x => chapter(x) === ch)).toHaveLength(n);
      expect(qs.filter(x => chapter(x) !== 5).every(x => x.test)).toBe(true);
      expect(qs.filter(x => chapter(x) === 5 && x.test)).toHaveLength(2);
    }
    const none = buildContent((files as TopicFile[]).map(f => ({ ...f, questions: f.questions.filter(x => !x.test) })));
    expect(composeMock(none, newState(NOW), seeded(1))).toHaveLength(24);
  });
  it('copes with too little content', () => {
    const small = buildContent(files.slice(0, 2));
    expect(composeMock(small, newState(NOW), seeded(1))).toHaveLength(8);
    expect(passMark(8)).toBe(6);
    expect(passMark(24)).toBe(18);
  });
  it('marks strictly, caps the time, feeds misses to review and files once', () => {
    let s: State = completeLesson(newState(NOW - 3 * DAY), ['three-a.fact-1'], NOW - 3 * DAY);
    s = startMock(c, s, NOW, seeded(5));
    const id = s.active!.id, items = s.active!.items.map((it, i) => ({ ...it, a: i === 0 ? [] : i < 6 ? [q(it.q).options.length - 1] : [...q(it.q).answer] }));
    const wrong = items.filter(i => !isRight(q(i.q), i.a)).length;
    s = finishMock(c, { ...s, active: { ...s.active!, items } }, id, NOW + 99 * 60e3);
    expect(s.active).toBeNull();
    expect(s.mocks[0]!.score).toBe(24 - wrong);
    expect(s.mocks[0]!.secs).toBe(45 * 60);
    expect(missedFacts(c, s.mocks[0]!)).toHaveLength(wrong);
    expect(s.mocks[0]!.items.map(i => i.order)).toEqual(items.map(i => i.order)); // for the review afterwards
    for (const id of missedFacts(c, s.mocks[0]!)) expect(makeItem(c, s, id).q.test).toBeUndefined();
    for (const it of items.slice(1)) {
      const right = isRight(q(it.q), it.a), f = q(it.q).facts[0]!;
      if (f !== 'three-a.fact-1') expect(!!s.facts[f]!.m).toBe(!right); // a lucky right answer is not treated as learned
    }
    expect(finishMock(c, s, id, NOW)).toBe(s);
  });
});

describe('readiness', () => {
  it('computes the tail of a sum of chances', () => {
    expect(atLeast([0.5, 0.5], 1)).toBeCloseTo(0.75);
    expect(atLeast([1, 1, 0], 2)).toBeCloseTo(1);
    expect(atLeast(Array(24).fill(0.75), 18)).toBeCloseTo(0.6074, 3); // binomial reference value
    expect(atLeast([0.2, 0.9], 0)).toBeCloseTo(1);
  });
  it('stays quiet without data, rises with learning and falls with time', () => {
    const none = readiness(c, newState(NOW), NOW);
    expect(none.enough).toBe(false);
    expect(none.pass).toBeLessThan(0.05);
    let s = newState(NOW);
    for (const t of c.topics) for (const l of t.lessons) s = completeLesson(s, l.facts, NOW);
    const now = readiness(c, s, NOW), later = readiness(c, s, NOW + 200 * DAY);
    expect(now.pass).toBeGreaterThan(0.95);
    expect(later.pass).toBeLessThan(now.pass);
    expect(now.enough).toBe(false); // 40 facts met, but nothing answered
    s.days[dayKey(NOW)] = { n: 60, right: 50, learned: 0 };
    expect(readiness(c, s, NOW).enough).toBe(true);
  });
  it('credits prior knowledge from answers to unmet facts', () => {
    const s = newState(NOW);
    expect(readiness(c, { ...s, fresh: { n: 40, right: 36 } }, NOW).expected).toBeGreaterThan(readiness(c, s, NOW).expected + 8);
  });
  it('never claims certainty', () => {
    expect(readinessLabel(1)).toBe('over 95%');
    expect(readinessLabel(0)).toBe('under 5%');
    expect(readinessLabel(0.62)).toBe('about 60%');
  });
});

describe('mix-ups', () => {
  const fact = (id: string, title: string, text: string): Fact => ({ id: `t.${id}`, title, text, hook: 'h', emoji: 'x', importance: 1, contrast: 't' });
  const set = [
    fact('a', 'Battle of Hastings', 'In 1066 William of Normandy defeated Harold at the **Battle of Hastings** in Sussex.'), fact('b', 'Battle of Bannockburn', 'Robert the Bruce beat the English at **Bannockburn** near Stirling in 1314.'),
    fact('c', 'Battle of Agincourt', 'Henry V and his archers beat a larger French army in 1415 at **Agincourt**.'), fact('d', 'Trafalgar', 'Nelson defeated the French and Spanish fleets in 1805, unlike at Hastings.'),
  ];
  it('hides the title and never offers an option the clue names', () => {
    expect(maskedClue(set[0]!)).not.toMatch(/hastings|battle/i);
    for (let i = 0; i < 20; i++) {
      const w = whichOne(set, set[3]!, seeded(i));
      expect(w!.options.map(o => o.label)).not.toContain('Battle of Hastings');
      expect(w!.options.filter(o => o.fact === set[3])).toHaveLength(1);
    }
    expect(matchUp(set, seeded(1))!.length).toBeGreaterThanOrEqual(3);
  });
  it('splits "name: detail" titles and drops rivals with the same answer', () => {
    const ages = [fact('a', 'Alcohol: 18', 'x'), fact('b', 'Gambling: 18', 'x'), fact('c', 'Driving: 17', 'x'), fact('d', 'Wine with a meal: 16', 'x')];
    expect(whichOne(ages, ages[0]!)!.options.map(o => o.label).sort()).toEqual(['16', '17', '18']);
    expect(new Set(matchUp(ages)!.map(p => p.label)).size).toBe(3);
  });
  it('finds the sets', () => expect(contrastSets(c).map(x => x.id)).toContain('three-a'));
});

describe('maps and time', () => {
  it('projects close to the real National Grid', () => {
    const [x, y] = project(51.5007, -0.1246); // Big Ben, TQ 302 796
    expect(x).toBeCloseTo(530, -1);
    expect(1230 - y).toBeCloseTo(180, -1);
    expect(onMap(-51.7, -57.85)).toBe(false);
    expect(onMap(48.86, 2.35)).toBe(false);
  });
  it('separates overseas places, keeps quiz pins apart and clusters neighbours', () => {
    const { mapped, beyond } = spots(c);
    expect(beyond.length).toBeGreaterThan(0);
    const round = mapRound(mapped, mapped[0]!, 4, 135, a => shuffle(a, seeded(2)));
    expect(round).toContain(mapped[0]);
    for (const a of round) for (const b of round) if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(135);
    expect(cluster([{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 90, y: 0 }], 40)).toHaveLength(2);
  });
  it('handles BC and AD', () => {
    expect(eraOf(-4000).id).toBe('prehistory');
    expect(eraOf(1066).id).toBe('medieval');
    expect(yearText({ year: -55 })).toBe('55 BC');
    expect(yearText({ year: 43 })).toBe('AD 43');
    expect(yearText({ year: 1914, yearEnd: 1918 })).toBe('1914 – 1918');
    for (const pos of [evenPosition, truePosition]) { const at = [-12000, -8000, -55, 43, 1066, 1945, 2024, 2100].map(pos); expect(at).toEqual([...at].sort((a, b) => a - b)); expect(at[0]).toBeGreaterThanOrEqual(0); expect(at.at(-1)).toBeLessThanOrEqual(1); }
  });
  it('orders only events whose dates are firm and apart', () => {
    const pool = [...datedFacts(c), { ...datedFacts(c)[0]!, id: 'x.vague', title: 'Vague', year: 1500, yearLabel: '16th century' }];
    for (let i = 0; i < 20; i++) { const r = orderingRound(pool, 6, a => shuffle(a, seeded(i))); expect(r).toHaveLength(6); expect(r.some(f => f.id === 'x.vague')).toBe(false); }
  });
});
