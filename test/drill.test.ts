import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import files, { mixups } from './fixture';
import { buildContent } from '../src/lib/content';
import { buildMixUps, clueFor, comeBack, factFor, planRun, type Round } from '../src/lib/drill';
import { describesAnswer, givenAway } from '../src/lib/giveaway';
import { seeded } from '../src/lib/random';
import type { MixFile, MixItem } from '../src/lib/types';

const c = buildContent(files), sets = buildMixUps(mixups, c), four = sets.get('four')!;
const clues = (rs: Round[]) => rs.flatMap(r => (r.kind === 'match' ? r.pairs.map(p => p.clue) : r.kind === 'which' ? [r.clue] : []));
const seeds = Array.from({ length: 40 }, (_, i) => seeded(i * 97 + 1));

describe('words that give an answer away', () => {
  it('finds plurals and adjectives, not chance likenesses', () => {
    for (const [clue, label] of [['It has a daffodil.', 'Daffodils'], ['The Scottish capital.', 'Scotland'], ['A Welsh saint.', 'Wales'], ['An Elizabethan playhouse.', 'Elizabeth I'], ['Victorian engineers.', 'Queen Victoria'], ['It ended Edwardian calm.', 'Edward VII'], ['A Georgian house.', 'George III'], ['Many cities.', 'City of London'], ['Wales’s flower.', 'The Welsh dragon'], ['Two churches.', 'The Church']] as const) expect(givenAway(clue, ['Other', label]), clue).toBeTruthy();
    for (const [clue, label] of [['It came with the king.', 'With honours'], ['The first king.', 'Henry I'], ['A new party.', 'Parts of speech'], ['Paris fell.', 'Parish council'], ['A human cost.', 'The Hume']] as const) expect(givenAway(clue, [label]), clue).toBeNull();
  });
});

describe('descriptions of pictures', () => {
  it('must not hold the answer in words or numbers', () => {
    for (const [alt, labels, ask] of [['Seventy-five candles.', ['75th'], 'Which birthday?'], ['Exactly sixteen peas.', ['14', '16'], 'From what age?'], ['A hand adds the sixteenth.', ['16th'], 'Which birthday?'], ['A row of four domes.', ['About 4%'], 'What share?'], ['Two red roses.', ['The Wars of the Roses'], 'Which war?']] as const) expect(describesAnswer(alt, [...labels], ask), alt).toBe(true);
    for (const [alt, labels, ask] of [['A stern queen in black.', ['Mary, Queen of Scots', 'Victoria'], 'Which queen?'], ['Seventy tiny candles and five cups.', ['75th'], 'Which birthday?'], ['One tall tower.', ['Mary I', '1 million'], 'Who?']] as const) expect(describesAnswer(alt, [...labels], ask), alt).toBe(false);
  });
});

describe('tell them apart', () => {
  it('leaves out whatever is not in order', () => {
    const bad = structuredClone(mixups.at(-1)!), [a, b, d] = bad.groups[0]!.items; a!.fact = 'one.fact-0'; b!.clues = []; d!.label = ' ';
    expect(buildMixUps([null, 3, {}, { set: 'four' }, { set: 'two', groups: [null, { ask: 'x' }, { ask: 'x', items: [null, {}] }] }, bad], c)).toEqual(new Map([['four', [{ ask: 'Which tree?', items: four[0]!.items.slice(3) }]]]));
    expect([...sets.keys()]).toEqual(['two', 'three-a', 'three-b', 'four']);
  });
  it('takes the card that explains a clue from the clue, or else from the item', () => {
    const file = structuredClone(mixups.at(-1)!), item = file.groups[0]!.items[0]!, own = c.facts.get(item.fact)!;
    item.clues = ['Plain.', { text: 'Elsewhere.', fact: 'one.fact-1' }, { text: 'Unknown.', fact: 'no.such' }, { text: 'Plain.', fact: 'one.fact-1' }, null, 7, { fact: 'one.fact-1' }, { text: ' ', fact: 'one.fact-1' }, { text: 'No fact.' }] as typeof item.clues;
    const got = buildMixUps([file], c).get('four')![0]!.items[0]!;
    expect(got.clues).toEqual(['Plain.', 'Elsewhere.', 'Unknown.', 'No fact.']); expect(got.fact).toBe(own);
    expect(got.clues.map(x => factFor(got, x).id)).toEqual([own.id, 'one.fact-1', own.id, own.id]);
  });
  it('makes a varied run in which no clue comes twice and answers stay in one group', () => {
    const runs = seeds.map(r => planRun(four, r));
    for (const rs of runs) { expect(rs).toHaveLength(10); expect(rs[0]!.kind).toBe('match'); expect(rs.filter(r => r.kind === 'picture')).toHaveLength(4); }
    expect(new Set(runs.map(rs => JSON.stringify(rs))).size).toBeGreaterThan(35);
    for (const groups of sets.values()) for (const rng of seeds) {
      const rs = planRun(groups, rng); expect(rs.length).toBeGreaterThanOrEqual(groups[0]!.items.length > 3 || groups.length > 1 ? 8 : 6); expect(new Set(clues(rs)).size).toBe(clues(rs).length);
      for (const r of rs) {
        if (r.kind === 'match') { expect(r.pairs.length).toBeGreaterThan(3); continue; }
        const { group, item, options } = r.kind === 'which' ? r : r.p;
        expect(options.filter(o => o === item)).toHaveLength(1); expect(options.every(o => group.items.includes(o))).toBe(true); expect(new Set(options.map(o => o.label)).size).toBe(Math.min(4, group.items.length));
      }
    }
  });
  it('brings a missed item back once, later, with a new clue', () => {
    let returned = 0;
    for (const rng of seeds) {
      const rs = planRun(four, rng), at = rs.findIndex((r, i) => r.kind === 'which' && !rs.slice(i + 1).some(x => x.kind === 'which' && x.item === r.item)), { item } = rs[at] as { item: MixItem };
      const more = comeBack(rs, at, four, item, [], rng), back = more.findIndex(x => x.kind === 'which' && x.back);
      expect(new Set(clues(more)).size).toBe(clues(more).length);
      if (back < 0) { expect(more).toBe(rs); expect(item.clues.every(x => clues(rs).includes(x))).toBe(true); continue; }
      returned++; expect(more).toHaveLength(rs.length + 1); expect(back).toBeGreaterThan(at); expect((more[back] as { item: MixItem }).item).toBe(item);
      expect(comeBack(more, back, four, item, [], rng)).toBe(more);
    }
    expect(returned).toBeGreaterThan(20);
  });
  it('keeps one fact with two names apart', () => {
    const groups = sets.get('three-a')!, cedar = groups[0]!.items[2]!, alder = groups[1]!.items[0]!;
    expect(cedar.fact).toBe(alder.fact); expect([cedar.label, alder.label]).toEqual(['Cedar', 'Alder']);
    alder.clues = ['It stands by the later gate.', 'It lost its top in a storm.'];
    const ask = (group: typeof groups[0], item: MixItem, n: number): Round => ({ kind: 'which', group, item, clue: item.clues[n]!, options: group.items });
    const rs = [ask(groups[0]!, cedar, 0), ask(groups[1]!, alder, 0)], more = comeBack(rs, 0, groups, cedar, []); // the later round on the other name is no substitute
    expect(more).toHaveLength(3); expect(more[2]).toMatchObject({ group: groups[0], item: cedar, back: true }); expect(cedar.clues.slice(1)).toContain(clues(more)[2]);
    const both = comeBack(more, 1, groups, alder, []); expect(both.at(-1)).toMatchObject({ item: alder, clue: alder.clues[1], back: true }); // nor does its return use up this one's
    expect(clueFor(alder, rs, 0, [])).toBe(alder.clues[1]); expect(clueFor(alder, rs, 1, [])).toBe(alder.clues[0]);
  });
  it('explains a wrong choice without giving away a clue still to come', () => {
    const rs = planRun(four, seeded(7)), at = rs.findIndex(r => r.kind === 'which'), coming = clues(rs.slice(at + 1));
    for (const item of four[0]!.items) { const clue = clueFor(item, rs, at, []); expect(item.clues).toContain(clue); if (item.clues.some(x => !coming.includes(x))) expect(coming).not.toContain(clue); }
    expect(comeBack(rs, 0, four, four[0]!.items[0]!, four[0]!.items[0]!.clues)).toBe(rs);
  });
});

describe('the real rounds', () => {
  const json = (dir: string) => readdirSync(dir).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) as unknown);
  const content = buildContent(json('content')), written = json('content/mixups') as MixFile[], real = buildMixUps(written, content);
  it('are all used, and never show a picture whose description holds an answer', () => {
    for (const { set, groups } of written) {
      expect(real.get(set)?.map(g => g.items.map(i => i.label))).toEqual(groups.map(g => g.items.map(i => i.label)));
      for (const rng of seeds.slice(0, 10)) {
        const rs = planRun(real.get(set)!, rng), all = real.get(set)!.flatMap(g => g.items);
        expect(rs.length, set).toBeGreaterThanOrEqual(all.length > 3 ? 5 : 4); expect(new Set(clues(rs)).size).toBe(clues(rs).length);
        for (const r of rs) if (r.kind === 'picture') for (const o of r.p.ask === 'name' ? [r.p.item] : r.p.options) expect(describesAnswer(o.fact.image!.alt, r.p.group.items.map(i => i.label), r.p.group.ask)).toBe(false);
      }
    }
  });
});
