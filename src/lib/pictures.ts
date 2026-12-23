import type { Item } from './learning';
import { shuffle, type Rng } from './random';
import type { Fact } from './types';

const common = new Set(['the', 'and', 'for', 'with', 'from', 'that', 'this', 'his', 'her', 'its', 'are', 'was', 'into', 'you', 'one', 'who', 'has', 'had', 'their', 'them', 'they', 'picture']);
const words = (s: string) => new Set((s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? []).map(w => w.replace(/(ies|es|s)$/, '')).filter(w => !common.has(w)));
/** Whether the hook still says something once the picture's caption has been read. Two versions of one idea only add reading. */
export function adds(hook: string, look: string): boolean {
  const h = words(hook), l = words(look), shared = [...h].filter(w => l.has(w)).length;
  return shared < Math.min(h.size, l.size) * 0.5;
}

/** Recognising something in a picture. Not a test question: it is never scored, scheduled or put in a practice test. */
export interface PictureQ { ask: 'name' | 'picture'; fact: Fact; options: Fact[] }
export function pictureQuestion(set: Fact[], fact: Fact, ask: PictureQ['ask'], rng: Rng = Math.random): PictureQ | null {
  if (!fact.image?.quiz) return null;
  const others = shuffle(set.filter(o => o.id !== fact.id && o.title !== fact.title && (ask === 'name' || o.image?.quiz)), rng).slice(0, 3);
  return others.length >= (ask === 'name' ? 2 : 3) ? { ask, fact, options: shuffle([fact, ...others], rng) } : null;
}
/** A few rounds, taking turns between naming a picture and finding one. */
export function pictureRounds(set: Fact[], max: number, rng: Rng = Math.random): PictureQ[] {
  const out: PictureQ[] = [];
  for (const f of shuffle(set, rng)) {
    if (out.length === max) break;
    const ask = out.length % 2 ? 'picture' as const : 'name' as const;
    const q = pictureQuestion(set, f, ask, rng) ?? pictureQuestion(set, f, 'name', rng);
    if (q) out.push(q);
  }
  return out;
}

export type Step = Item | { picture: PictureQ };
export const isPicture = (s: Step): s is { picture: PictureQ } => 'picture' in s;
/** At most one picture to every six test questions, on a fact asked three questions earlier: a second look from another angle. */
export function withPictures(items: Item[], setFor: (factId: string) => Fact[] | undefined, rng: Rng = Math.random): Step[] {
  const want = Math.min(3, Math.floor(items.length / 6)), out: Step[] = items.slice();
  const found = shuffle(items.flatMap((x, at) => {
    const set = setFor(x.factId), fact = set?.find(f => f.id === x.factId);
    const picture = set && fact && at + 4 <= items.length ? pictureQuestion(set, fact, rng() < 0.5 ? 'name' : 'picture', rng) ?? pictureQuestion(set, fact, 'name', rng) : null;
    return picture ? [{ at: at + 4, picture }] : [];
  }), rng).slice(0, want);
  for (const { at, picture } of found.sort((a, b) => b.at - a.at)) out.splice(at, 0, { picture });
  return out;
}
