import { describesAnswer } from './giveaway';
import type { Item } from './learning';
import { shuffle, type Rng } from './random';
import type { MixGroup, MixItem } from './types';

/** Recognising something in a picture. Not a test question: it is never scored, scheduled or put in a practice test. */
export interface PictureQ { ask: 'name' | 'picture'; group: MixGroup; item: MixItem; options: MixItem[] }
/** A picture may only be asked about when its description, which is all some people have, does not hold the answer. */
const usable = (group: MixGroup, { fact: { image } }: MixItem) => !!image?.quiz && !describesAnswer(image.alt, group.items.map(i => i.label), group.ask);
export function pictureQuestion(group: MixGroup, item: MixItem, ask: PictureQ['ask'], rng: Rng = Math.random): PictureQ | null {
  if (!usable(group, item)) return null;
  const others = shuffle(group.items.filter(o => o.fact !== item.fact && (ask === 'name' || usable(group, o))), rng).slice(0, 3);
  return others.length >= (ask === 'name' ? 1 : 3) ? { ask, group, item, options: shuffle([item, ...others], rng) } : null;
}

/** Enough beside the line that decodes the picture. All of it when the cut would fall within bold words or a name with initials. */
export function firstSentence(text: string): string {
  const first = /^.{30,}?[a-z0-9)*][.!?](?:\*\*)?(?=\s)/.exec(text)?.[0];
  return first && first.split('**').length % 2 ? first : text;
}

export type Step = Item | { picture: PictureQ };
export const isPicture = (s: Step): s is { picture: PictureQ } => 'picture' in s;
/** At most one picture to every six test questions, on a fact asked three questions earlier: a second look from another angle. */
export function withPictures(items: Item[], groupFor: (factId: string) => MixGroup | undefined, rng: Rng = Math.random): Step[] {
  const want = Math.min(3, Math.floor(items.length / 6)), out: Step[] = items.slice();
  const found = shuffle(items.flatMap((x, at) => {
    const group = groupFor(x.factId), item = group?.items.find(i => i.fact.id === x.factId);
    const picture = group && item && at + 4 <= items.length ? pictureQuestion(group, item, rng() < 0.5 ? 'name' : 'picture', rng) ?? pictureQuestion(group, item, 'name', rng) : null;
    return picture ? [{ at: at + 4, picture }] : [];
  }), rng).slice(0, want);
  for (const { at, picture } of found.sort((a, b) => b.at - a.at)) out.splice(at, 0, { picture });
  return out;
}
