export type ChapterId = 1 | 2 | 3 | 4 | 5;
export interface Lesson { title: string; facts: string[] }
export interface Topic { id: string; chapter: ChapterId; order: number; title: string; emoji: string; summary: string; story: string; lessons: Lesson[] }
export interface Place { name: string; lat: number; lon: number }
/** One of several places in a fact. `match` is how the text spells it, when that differs from the name. */
export interface NamedPlace extends Place { match?: string }
/** `alt` never names the answer. `quiz` means the picture alone is enough to tell which one of its set it is. */
export interface Picture { file: string; alt: string; look: string; quiz?: boolean }
export interface Fact {
  id: string; title: string; text: string; hook?: string; emoji: string; importance: 1 | 2 | 3;
  year?: number; yearEnd?: number; yearLabel?: string; place?: Place; contrast?: string; note?: string;
  places?: NamedPlace[]; image?: Picture; cue?: string;
}
export type Level = 1 | 2 | 3;
/** `options` may hold spare wrong ones: see `optionOrder`. `test` questions appear only in practice tests, so that a score shows knowledge and not recognition. */
export interface Question {
  id: string; facts: string[]; type: 'single' | 'multi' | 'tf' | 'statement'; stem: string; options: string[]; answer: number[]; explain: string;
  level?: Level; test?: true;
}
/** Hand-written material for "Tell them apart", one file for each set of look-alikes: see docs/CONTENT.md. */
export interface MixFile { set: string; groups: { ask: string; items: { fact: string; label: string; clues: MixClue[] }[] }[] }
/** A clue that another card explains better than the item's own names that card, which may be from outside the set. */
export type MixClue = string | { text: string; fact: string };
/** One of several answers to the same question. `label` is its short name, not the fact's title, and `why` holds the cards of clues that name one. */
export interface MixItem { fact: Fact; label: string; clues: string[]; why?: Map<string, Fact> }
export interface MixGroup { ask: string; items: MixItem[] }
export interface TopicFile { topic: Topic; facts: Fact[]; questions: Question[] }
