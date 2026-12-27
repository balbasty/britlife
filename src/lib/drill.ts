import type { Content } from './content';
import { pictureQuestion, type PictureQ } from './pictures';
import { shuffle, type Rng } from './random';
import type { Fact, MixFile, MixGroup, MixItem } from './types';

const said = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
/** Set id to its groups. What is not in order is left out, and a group needs two left to choose between. */
export function buildMixUps(files: unknown[], c: Content): Map<string, MixGroup[]> {
  const out = new Map<string, MixGroup[]>();
  for (const file of files as MixFile[]) {
    if (!said(file?.set) || !Array.isArray(file.groups) || out.has(file.set)) continue;
    const groups = file.groups.flatMap((g): MixGroup[] => {
      if (!said(g?.ask) || !Array.isArray(g.items)) return [];
      const items: MixItem[] = [];
      for (const x of g.items) {
        const fact = c.facts.get(x?.fact), clues: string[] = [], why = new Map<string, Fact>();
        for (const clue of Array.isArray(x?.clues) ? x.clues : []) {
          const text = typeof clue === 'string' ? clue : clue?.text, card = typeof clue === 'string' ? undefined : c.facts.get(clue?.fact);
          if (!said(text) || clues.includes(text)) continue;
          clues.push(text); if (card && card !== fact) why.set(text, card);
        }
        if (fact?.contrast === file.set && said(x.label) && clues.length && !items.some(i => i.label === x.label)) items.push({ fact, label: x.label, clues, ...(why.size ? { why } : {}) });
      }
      return items.length > 1 ? [{ ask: g.ask, items }] : [];
    });
    if (groups.length) out.set(file.set, groups);
  }
  return out;
}

/** The card that explains a clue: the one it names, or else the item's own. */
export const factFor = (item: MixItem, clue: string): Fact => item.why?.get(clue) ?? item.fact;

export interface Asked { item: MixItem; clue: string }
export type Round = { kind: 'match'; pairs: Asked[] } | ({ kind: 'which'; group: MixGroup; options: MixItem[]; back?: true } & Asked) | { kind: 'picture'; p: PictureQ };
/** Items are told apart as themselves, never by fact: one fact may stand in two groups, with another name in each. */
const itemOf = (r: Round) => (r.kind === 'which' ? r.item : r.kind === 'picture' ? r.p.item : null);
const cluesOf = (rounds: Round[]) => rounds.flatMap(r => (r.kind === 'match' ? r.pairs.map(p => p.clue) : r.kind === 'which' ? [r.clue] : []));

const MATCH = 5, PICTURES = 4, ROUNDS = 10, ENOUGH = 8;
function which(group: MixGroup, item: MixItem, clue: string, rng: Rng): Round {
  return { kind: 'which', group, item, clue, options: shuffle([item, ...shuffle(group.items.filter(i => i !== item), rng).slice(0, 3)], rng) };
}
/**
 * One run: a match, then clues and pictures by turns. No clue comes twice. Items keep a clue back for a second try as long as
 * there is other material; only a short run spends those too.
 */
export function planRun(groups: MixGroup[], rng: Rng = Math.random): Round[] {
  const used = new Set<string>(), times = new Map<MixItem, number>(), all = shuffle(groups.flatMap(group => group.items.map(item => ({ group, item }))), rng);
  const count = (i: MixItem) => times.set(i, (times.get(i) ?? 0) + 1), seen = (i: MixItem) => times.get(i) ?? 0, spare = (i: MixItem) => i.clues.filter(c => !used.has(c));

  const big = shuffle(groups.filter(g => g.items.length > 3), rng)[0];
  const pairs = big ? shuffle(big.items, rng).slice(0, MATCH).map(item => ({ item, clue: shuffle([...item.clues].sort((a, b) => a.length - b.length).slice(0, 2), rng)[0]! })) : [];
  for (const p of pairs) { used.add(p.clue); count(p.item); }

  const pictures: Round[] = [];
  for (const { group, item } of [...all].sort((a, b) => seen(a.item) - seen(b.item))) {
    if (pictures.length === PICTURES) break;
    if (pictures.some(p => itemOf(p)?.fact === item.fact)) continue;
    const p = pictureQuestion(group, item, pictures.length % 2 ? 'picture' : 'name', rng) ?? pictureQuestion(group, item, 'name', rng);
    if (p) { pictures.push({ kind: 'picture', p }); count(item); }
  }

  const texts: Round[] = [], first = pairs.length ? 1 : 0, total = () => first + pictures.length + texts.length;
  const ask = (keep: number, upTo: number) => {
    while (total() < upTo) {
      const next = all.filter(x => spare(x.item).length > keep).sort((a, b) => seen(a.item) - seen(b.item))[0];
      if (!next) return;
      const clue = shuffle(spare(next.item), rng)[0]!;
      used.add(clue); count(next.item); texts.push(which(next.group, next.item, clue, rng));
    }
  };
  ask(1, ROUNDS); ask(0, ENOUGH);

  // Pictures spread evenly between the clues, and the same answer not twice running where that can be helped.
  const left = [...texts], pics = [...pictures], out: Round[] = pairs.length ? [{ kind: 'match', pairs }] : [], gap = left.length / (pics.length + 1);
  while (left.length || pics.length) {
    const from = pics.length && (!left.length || texts.length - left.length >= gap * (pictures.length - pics.length + 1)) ? pics : left, last = out.at(-1), at = from.findIndex(r => !last || itemOf(r)?.fact !== itemOf(last)?.fact);
    out.push(...from.splice(Math.max(0, at), 1));
  }
  return out;
}

/** After a miss the item returns once, a few rounds on, with a clue not met so far. Not needed if one is still to come anyway. */
export function comeBack(rounds: Round[], at: number, groups: MixGroup[], missed: MixItem, told: string[], rng: Rng = Math.random): Round[] {
  if (rounds.some((r, i) => r.kind === 'which' && r.item === missed && (r.back || i > at))) return rounds;
  const used = new Set([...cluesOf(rounds), ...told]), group = groups.find(g => g.items.includes(missed)), clue = shuffle(missed.clues.filter(c => !used.has(c)), rng)[0];
  return group && clue ? [...rounds.slice(0, at + 4), { ...which(group, missed, clue, rng), back: true } as Round, ...rounds.slice(at + 4)] : rounds;
}
/** What to say of an item chosen by mistake: a clue already met if there is one, so that nothing still to come is given away. */
export function clueFor(item: MixItem, rounds: Round[], at: number, told: string[]): string {
  const met = [...cluesOf(rounds.slice(0, at + 1)), ...told], coming = cluesOf(rounds.slice(at + 1));
  return item.clues.find(c => met.includes(c)) ?? [...item.clues].reverse().find(c => !coming.includes(c)) ?? item.clues[0]!;
}
