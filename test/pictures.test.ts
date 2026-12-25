import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import files, { mixups } from './fixture';
import { buildContent } from '../src/lib/content';
import { buildMixUps } from '../src/lib/drill';
import { makeItem } from '../src/lib/learning';
import { SET_GROUPS, confusedWith, contrastSets, cueDiff, groupSets, lineUp } from '../src/lib/mixups';
import { startMock } from '../src/lib/mock';
import { firstSentence, isPicture, pictureQuestion, withPictures } from '../src/lib/pictures';
import { fit, labels, linkPlaces, oneAnswer, placesOf, spots, spread, type Box } from '../src/lib/places';
import { newState } from '../src/lib/state';
import type { Fact, TopicFile } from '../src/lib/types';

const c = buildContent(files), groups = [...buildMixUps(mixups, c).values()].flat(), group = groups.find(g => g.items.length === 5)!;
const fact = (id: string, more: Partial<Fact> = {}): Fact => ({ id, title: id, text: id, hook: 'h', emoji: 'x', importance: 1, ...more });
const at = (name: string, lat = 52, lon = -1, match?: string) => ({ name, lat, lon, ...(match ? { match } : {}) });
const show = (f: { text: string; places: ReturnType<typeof at>[] }) => linkPlaces(f.text, f.places).map(p => (p.place === undefined ? p.runs.map(r => r.text).join('') : `[${p.place}:${p.runs.map(r => (r.bold ? `<${r.text}>` : r.text)).join('')}]`)).join('');

describe('optional extras in the content', () => {
  const build = (extra: object) => { const f = structuredClone(files[0]) as TopicFile; Object.assign(f.facts[1]!, { places: undefined, image: undefined, cue: undefined, hook: undefined }, extra); return buildContent([f]).facts.get('one.fact-1')!; };
  const image = { file: 'a.svg', alt: 'A', look: 'B' };
  it('drops what is not in order and keeps the fact', () => {
    for (const bad of [{ image: 'x.svg' }, { image: { ...image, file: '../a.svg' } }, { image: { ...image, file: 'https://example.com/a.svg' } }, { image: { ...image, alt: '' } }, { image: { file: 'a.svg' } }, { places: 'York' }, { places: [at('York')] }, { places: [at('York'), { name: 'B' }] }, { cue: 4 }, { hook: ' ' }, { hook: 7 }, { places: null, image: null }]) {
      const f = build(bad);
      expect(f.title).toBeTruthy(); expect(f.image ?? f.places ?? f.cue ?? f.hook).toBeUndefined();
    }
    expect(build({ image, cue: 'c', places: [at('York'), at('Leeds')] })).toMatchObject({ image, cue: 'c', place: { name: 'York' } });
  });
});

describe('several places', () => {
  it('finds each name once, longest first, whole words only, across bold', () => {
    expect(show({ text: 'From **Bath and York** to New York, then Yorkshire and York.', places: [at('York'), at('New York'), at('Bath')] })).toBe('From [2:<Bath>] and [0:<York>] to [1:New York], then Yorkshire and York.');
    expect(show({ text: 'The **Free French** city.', places: [at('Paris', 1, 1, 'French city'), at('Nowhere')] })).toBe('The Free [0:<French> city].');
    expect(show({ text: 'A **Tes**tbury day', places: [at('Testbury')] })).toBe('A [0:<Tes>tbury] day');
    expect(show({ text: 'the Welsh capital', places: [at('Cardiff', 1, 1, 'Welsh capital')] })).toBe('the [0:Welsh capital]');
  });
  it('puts every place on the shared map, each fact once per spot', () => {
    const { mapped, beyond } = spots(c), f = c.facts.get('one.fact-0')!;
    expect(placesOf(f)).toHaveLength(5);
    expect([...mapped, ...beyond].filter(s => s.facts.includes(f))).toHaveLength(5);
    expect(new Set([...mapped, ...beyond].map(s => s.id)).size).toBe(mapped.length + beyond.length);
    for (const s of mapped) expect(new Set(s.facts).size).toBe(s.facts.length);
  });
  it('asks only for names that stand for one spot', () => {
    const { mapped } = spots(c), names = oneAnswer(mapped).map(s => s.name);
    expect(mapped.filter(s => s.name === 'York')).toHaveLength(2);
    expect(names).not.toContain('York'); expect(names).toContain('York New');
  });
  it('fits every point in the frame and keeps some coast in sight', () => {
    for (const ps of [[{ x: 500, y: 1000 }, { x: 501, y: 1001 }], [{ x: 0, y: 20 }, { x: 640, y: 1200 }], [{ x: 660, y: 700 }, { x: 640, y: 720 }, { x: 100, y: 710 }]]) {
      const b = fit(ps, 0.92);
      expect(b.w).toBeGreaterThanOrEqual(300); expect(b.w / b.h).toBeCloseTo(0.92);
      for (const p of ps) { expect(p.x > b.x && p.x < b.x + b.w).toBe(true); expect(p.y > b.y && p.y < b.y + b.h).toBe(true); }
    }
  });
  it('separates pins and never lets labels collide', () => {
    const pins = spread([{ x: 100, y: 100 }, { x: 100, y: 100 }, { x: 103, y: 101 }, { x: 5, y: 190 }], 26, 200, 200);
    pins.forEach((a, i) => pins.slice(i + 1).forEach(b => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(25)));
    const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    for (const chosen of [null, 0, 1, 2, 3]) {
      const ls = labels(pins, [80, 80, 80, 190], 18, 200, 200, chosen), on = ls.filter(l => l !== null);
      on.forEach((a, i) => { expect(a.x >= 0 && a.x + a.w <= 200 && a.y >= 0 && a.y + a.h <= 200).toBe(true); on.slice(i + 1).forEach(b => expect(hit(a, b)).toBe(false)); });
      if (chosen !== null) expect(ls[chosen]).not.toBeNull();
    }
  });
});

describe('line-ups', () => {
  it('runs oldest first with undated ones after', () => {
    expect(lineUp([fact('a'), fact('b', { year: 1900 }), fact('c', { year: -50 }), fact('d')]).map(f => f.id)).toEqual(['c', 'b', 'a', 'd']);
  });
  it('marks the words of a cue that nobody shares', () => {
    expect(cueDiff(['Six wives', 'Six days', 'Lost his head']).map(ws => ws.filter(w => w.own).map(w => w.text))).toEqual([['wives'], ['days'], ['Lost his head']]);
  });
  it('knows which member a wrong answer named', () => {
    const kings = [fact('1', { title: 'Henry VIII' }), fact('2', { title: 'Charles I' }), fact('3', { title: 'Charles II' }), fact('4', { title: 'Wales: the daffodil' })];
    expect(confusedWith(kings, kings[0]!, ['Charles II'])?.id).toBe('3');
    expect(confusedWith(kings, kings[0]!, ['A daffodil'])?.id).toBe('4');
    expect(confusedWith(kings, kings[0]!, ['William of Orange', 'False', '1945', 'King Henry VIII'])).toBeNull();
  });
});

describe('picture rounds', () => {
  it('uses only pictures that can stand alone, and labels of one group', () => {
    const [one, ...rest] = group.items, q = pictureQuestion(group, one!, 'picture')!;
    const swap = (extra: object) => { const item = { ...one!, fact: { ...one!.fact, image: { ...one!.fact.image!, ...extra } } }; return pictureQuestion({ ...group, items: [item, ...rest] }, item, 'name'); };
    expect(q.options).toHaveLength(4); expect(q.options.every(o => group.items.includes(o) && o.fact.image?.quiz)).toBe(true); expect(q.options).toContain(q.item);
    expect(swap({})).not.toBeNull(); expect(swap({ quiz: false })).toBeNull(); expect(swap({ alt: 'Two birches in a field' })).toBeNull();
    expect(pictureQuestion({ ...group, items: [one!] }, one!, 'name')).toBeNull();
    expect(pictureQuestion({ ...group, items: group.items.slice(0, 3) }, one!, 'picture')).toBeNull();
  });
  it('explains in one sentence', () => {
    expect(firstSentence('**Elizabeth I** was a Protestant queen of England. She found a balance.')).toBe('**Elizabeth I** was a Protestant queen of England.');
    expect(firstSentence('**King Alfred the Great defeated the Vikings.** Under him it grew.')).toBe('**King Alfred the Great defeated the Vikings.**');
    for (const whole of ['Short. Then more follows here.', '**Two sentences are in bold here. Both of them.** End.', 'The author of these books was J. K. Rowling']) expect(firstSentence(whole)).toBe(whole);
  });
  it('appears sparingly in a review, well after the test question on the same fact', () => {
    const s = newState(), items = [...c.facts.keys()].slice(0, 20).map(id => makeItem(c, s, id));
    for (let n = 0; n < 30; n++) {
      const steps = withPictures(items, id => groups.find(g => g.items.some(i => i.fact.id === id))), pics = steps.filter(isPicture);
      expect(pics.length).toBe(3); expect(steps.filter(x => !isPicture(x))).toEqual(items);
      for (const p of pics) expect(steps.indexOf(p) - steps.findIndex(x => !isPicture(x) && x.factId === p.picture.item.fact.id)).toBeGreaterThan(3);
    }
    expect(withPictures(items.slice(0, 5), () => group)).toHaveLength(5);
  });
  it('never reaches a practice test', () => {
    const m = startMock(c, newState()).active!;
    expect(JSON.stringify(m)).not.toMatch(/svg|picture/);
  });
});

describe('line-ups in Explore', () => {
  const real = contrastSets(buildContent(readdirSync('content').filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`content/${f}`, 'utf8')) as TopicFile)), 1);
  it('has a heading for every real set, once', () => {
    const placed = Object.values(SET_GROUPS).flat();
    expect(real.map(s => s.id).filter(id => !placed.includes(id))).toEqual([]);
    expect(new Set(placed).size).toBe(placed.length);
    expect(groupSets(real).flatMap(g => g.sets).length).toBe(real.length);
  });
  it('keeps an unknown set, under the last heading', () => {
    const groups = groupSets([{ id: 'brand-new' }, { id: 'wars' }]);
    expect(groups.map(g => g.sets.map(s => s.id))).toEqual([['wars'], ['brand-new']]);
  });
});
