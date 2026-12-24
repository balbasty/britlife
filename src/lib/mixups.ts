import type { Content } from './content';
import { shuffle, type Rng } from './random';
import { isDated } from './timeline';
import type { Fact } from './types';

export const SET_NAMES: Record<string, string> = {
  'patron-saints': 'Patron saints', 'national-flowers': 'National flowers', battles: 'Battles', monarchs: 'Kings and queens', 'civil-war-side': 'Civil War sides',
  inventors: 'Inventors', scientists: 'Scientists', authors: 'Authors', poets: 'Poets', composers: 'Composers', artists: 'Artists', architects: 'Architects',
  'sports-people': 'Sporting heroes', festivals: 'Festivals', parliaments: 'Parliaments', courts: 'Courts', ages: 'Ages and eras', 'voting-rights': 'Winning the vote',
  wars: 'Wars', landmarks: 'Landmarks', population: 'Population figures', invaders: 'Invaders and settlers', reformers: 'Reformers', 'prime-ministers': 'Prime ministers',
  explorers: 'Explorers', 'emergency-money': 'Money and numbers to know',
  'henry-wives': 'Henry VIII’s wives', capitals: 'Capital cities', foods: 'Traditional foods', 'world-bodies': 'International bodies',
};
export const setName = (id: string) => SET_NAMES[id] ?? id.replace(/-/g, ' ').replace(/^./, s => s.toUpperCase());

const LAST_GROUP = 'More line-ups';
/** Where each set is listed. One that is missing here still turns up, under the last heading. */
export const SET_GROUPS: Record<string, string[]> = {
  People: ['monarchs', 'henry-wives', 'prime-ministers', 'reformers', 'explorers', 'inventors', 'scientists', 'sports-people'],
  'Writers and artists': ['authors', 'poets', 'composers', 'artists', 'architects'],
  'Events and eras': ['ages', 'invaders', 'battles', 'wars', 'civil-war-side'],
  Places: ['landmarks', 'capitals'],
  'Government and law': ['parliaments', 'courts', 'voting-rights', 'world-bodies'],
  'Customs and numbers': ['patron-saints', 'national-flowers', 'festivals', 'foods', 'population', 'emergency-money'],
};
export function groupSets<T extends { id: string }>(sets: T[]): { name: string; sets: T[] }[] {
  const placed = new Set(Object.values(SET_GROUPS).flat());
  return [...Object.entries(SET_GROUPS).map(([name, ids]) => ({ name, sets: ids.flatMap(id => sets.filter(s => s.id === id)) })), { name: LAST_GROUP, sets: sets.filter(s => !placed.has(s.id)) }].filter(g => g.sets.length);
}

export function contrastSets(c: Content, min = 2): { id: string; facts: Fact[] }[] {
  const sets = new Map<string, Fact[]>();
  for (const f of c.facts.values()) if (f.contrast) sets.set(f.contrast, [...(sets.get(f.contrast) ?? []), f]);
  return [...sets].filter(([, fs]) => fs.length >= min).map(([id, facts]) => ({ id, facts })).sort((a, b) => setName(a.id).localeCompare(setName(b.id)));
}

const STOP = new Set(['the', 'and', 'for', 'with', 'from', 'into', 'over', 'that', 'this', 'day', 'war', 'act', 'was', 'his', 'her', 'who', 'are', 'its']);
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']s\b/g, '');
const words = (s: string) => fold(s).match(/[a-z0-9]+/g) ?? [];
const stem = (w: string) => (w.length > 4 ? w.replace(/(ies|es|s)$/, '') : w);
const keys = (title: string) => new Set(words(title).filter(w => !STOP.has(w) && (w.length > 2 || /\d/.test(w))).map(stem));

export const GAP = '_____';
/** The fact's text with the words of its own title blanked out, or null if too little is left to go on. */
export function maskedClue(f: Fact): string | null {
  const mine = keys(f.title), left = new Set<string>();
  let hidden = 0, total = 0;
  const text = f.text.replace(/\*\*/g, '').replace(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu, w => {
    total++;
    const parts = words(w);
    if (!parts.some(x => mine.has(stem(x)))) { parts.filter(x => x.length > 3 || /\d/.test(x)).forEach(x => left.add(x)); return w; }
    hidden++;
    return GAP;
  }).replace(/_____(?:[\s-]+_____)+/g, GAP);
  return left.size >= 4 && hidden / total <= 0.4 ? text : null;
}
/** Titles such as "Wales: the daffodil" already hold a question and its answer. */
function halves(f: Fact): [string, string] | null {
  const m = /^([^:]+): (.+)$/.exec(f.title);
  return m ? [m[1]!, m[2]!] : null;
}

export interface Named { fact: Fact; label: string }
export interface WhichOne { fact: Fact; clue: string; options: Named[] }
/** Can `other` be ruled out for this clue? Not if the clue names it, or the titles overlap too much to tell apart. */
export function distinct(f: Fact, other: Fact): boolean {
  if (f.id === other.id) return false;
  const a = keys(f.title), b = keys(other.title), text = new Set(words(f.text).map(stem));
  const onlyB = [...b].filter(w => !a.has(w)), onlyA = [...a].filter(w => !b.has(w));
  return onlyA.length > 0 && onlyB.length > 0 && !onlyB.some(w => text.has(w)) && !onlyA.some(w => new Set(words(other.text).map(stem)).has(w));
}
export function whichOne(set: Fact[], f: Fact, rng: Rng = Math.random): WhichOne | null {
  const half = halves(f), enough = Math.max(1, Math.min(2, set.length - 1));
  if (half) {
    const rivals = new Map(set.flatMap(o => { const h = halves(o); return h && fold(h[1]) !== fold(half[1]) && fold(h[0]) !== fold(half[0]) ? [[fold(h[1]), { fact: o, label: h[1] }] as const] : []; }));
    const others = shuffle([...rivals.values()], rng).slice(0, 3);
    if (others.length >= enough) return { fact: f, clue: half[0], options: shuffle([{ fact: f, label: half[1] }, ...others], rng) };
  }
  const clue = maskedClue(f);
  if (!clue) return null;
  const others = shuffle(set.filter(o => distinct(f, o)), rng).slice(0, 3);
  return others.length >= enough ? { fact: f, clue, options: shuffle([f, ...others], rng).map(o => ({ fact: o, label: o.title })) } : null;
}
/** The member of the set that a wrong answer named, when it plainly names exactly one. */
export function confusedWith(set: Fact[], fact: Fact, wrong: string[]): Fact | null {
  const all = (t: string) => new Set(words(t).filter(w => !STOP.has(w) && !/^(an?|of|in|on|to|by|at)$/.test(w)).map(stem)); // keeps I and II apart
  for (const option of wrong) {
    const mine = all(option), exact = set.filter(f => [f.title, ...(halves(f) ?? [])].some(l => fold(l) === fold(option)));
    const near = () => set.filter(f => { const t = all(f.title); return t.size > 0 && [...mine].some(w => /[a-z]{3}/.test(w)) && ([...mine].every(w => t.has(w)) || [...t].every(w => mine.has(w))); });
    const hits = exact.length ? exact : near();
    if (hits.length === 1 && hits[0]!.id !== fact.id) return hits[0]!;
  }
  return null;
}
/** Dated members oldest first, then the rest in course order. */
export const lineUp = (facts: Fact[]): Fact[] => [...facts.filter(isDated).sort((a, b) => a.year - b.year || (a.yearEnd ?? a.year) - (b.yearEnd ?? b.year)), ...facts.filter(f => !isDated(f))];
/** Each cue in words, marking those that none of the others share. */
export function cueDiff(cues: string[]): { text: string; own: boolean }[][] {
  const sets = cues.map(c => new Set(words(c).map(stem)));
  return cues.map((c, i) => c.split(/(\s+)/).filter(Boolean).map(text => { const w = words(text).map(stem); return { text, own: w.length > 0 && w.every(x => !sets.some((s, j) => j !== i && s.has(x))) }; }))
    .map(ws => ws.reduce<{ text: string; own: boolean }[]>((out, w, n) => { // neighbours join up into one phrase
      const last = out.at(-1), own = w.own || (!w.text.trim() && !!last?.own && !!ws[n + 1]?.own);
      if (last?.own === own) last.text += w.text; else out.push({ text: w.text, own });
      return out;
    }, []));
}
export interface Pair extends Named { clue: string }
/** Up to four facts that are all mutually distinct, for matching names to clues. */
export function matchUp(set: Fact[], rng: Rng = Math.random): Pair[] | null {
  const mixed = shuffle(set, rng), short: Pair[] = [], long: Pair[] = [];
  for (const f of mixed) {
    const h = halves(f), clue = maskedClue(f);
    if (h && short.every(o => fold(o.label) !== fold(h[1]) && fold(o.clue) !== fold(h[0]))) short.push({ fact: f, label: h[1], clue: h[0] });
    if (clue && long.every(o => distinct(f, o.fact))) long.push({ fact: f, label: f.title, clue });
  }
  const best = short.length >= 3 ? short : long;
  return best.length >= 3 ? best.slice(0, 4) : null;
}
