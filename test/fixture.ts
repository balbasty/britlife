import type { Fact, MixFile, Question, TopicFile } from '../src/lib/types';
/** Made-up topics, large enough to compose a full test. Used by unit tests and by `vite --mode fixture`. */
export const PICTURED = 7;
const PLACES = [['Exampleton', 51.5, -0.12], ['Testbury', 53.4, -2.98], ['Mockford', 55.95, -3.2], ['Sampleby', 54.6, -5.93], ['Overseas Isle', -51.7, -57.85]] as const;
const WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];
/** Facts with several places: spread out, on top of each other, and one off the map. */
type Named = [string, number, number, string?];
const PAIRS_TEXT = 'It happened in **Exampleton and Test**bury, then in York New and York, and is now number 0 in the book.';
const PAIRS: Record<string, Named[]> = {
  one: [['Exampleton one', 51.55, -0.12, 'Exampleton'], ['Testbury', 53.4, -2.98], ['York', 55.95, -3.2], ['York New', 54.6, -5.93], ['Overseas Isle', -51.7, -57.85, 'book']],
  'three-a': [['Exampleton three', 51.5, -0.12, 'Exampleton'], ['Testbury', 51.51, -0.12], ['York', 51.52, -0.1]],
};
/** Kept for practice tests, with spare wrong options: by turns one of eight, two of seven and one of five. */
function exam(id: string, fact: string, i: number, level: 1 | 2 | 3): Question {
  const wrong = (n: number) => Array.from({ length: n }, (_, k) => `not ${WORDS[k]} of ${id} ${i}`), base = { id: `${id}.t${i + 1}`, facts: [fact], level, test: true as const, explain: 'So it is.' };
  return i % 3 === 0 ? { ...base, type: 'single', stem: `Exam ${id}: pick number ${i}`, options: [...wrong(3), `right of ${id} ${i}`, ...wrong(7).slice(3)], answer: [3] }
    : i % 3 === 1 ? { ...base, type: 'multi', stem: `Exam ${id}: which TWO fit number ${i}?`, options: [`right of ${id} ${i}`, ...wrong(5), `also right of ${id} ${i}`], answer: [0, 6] }
    : { ...base, type: 'statement', stem: `Exam ${id}: which of these statements about number ${i} is correct?`, options: [`right of ${id} ${i}`, ...wrong(4)], answer: [0] };
}
function topic(id: string, chapter: 1 | 2 | 3 | 4 | 5, order: number, n: number): TopicFile {
  const facts: Fact[] = Array.from({ length: n }, (_, i) => {
    const p = PLACES[(Math.floor(i / 3) + chapter) % PLACES.length]!;
    return {
      id: `${id}.fact-${i}`, title: `${id} item ${'abcdefghijklmnopqrstuvwxyz'[i]}`, text: `The **answer** to number ${i} in ${id} is value ${i}, and nothing else will do here.`, emoji: '🦢', importance: ((i % 3) + 1) as 1 | 2 | 3, ...(i % 2 ? {} : { hook: `Picture ${i} geese.` }),
      ...(i % 2 ? { year: 1000 + chapter * 100 + i * 17 } : {}), ...(i % 3 === 0 ? { place: i === 0 && PAIRS[id] ? { name: PAIRS[id][0]![0], lat: PAIRS[id][0]![1], lon: PAIRS[id][0]![2] } : { name: `${p[0]} ${id}`, lat: p[1] + i / 20, lon: p[2] } } : {}), ...(i < 5 ? { contrast: id } : {}), ...(i === 0 && PAIRS[id] ? { places: PAIRS[id].map(([name, lat, lon, match]) => ({ name, lat, lon, ...(match ? { match } : {}) })), text: PAIRS_TEXT } : {}),
      ...(i < 5 ? { cue: `value number ${WORDS[i]}` } : {}), ...(i < 7 ? { image: { file: `${id}.fact-${i}.svg`, alt: `A row of ${WORDS[i]} dots`, look: `Count the dots: ${WORDS[i]} of them.`, quiz: i < 5 } } : {}), ...(i === 0 ? { note: 'This has since changed.' } : {}),
    };
  });
  const level = (i: number) => ((i % 3) + 1) as 1 | 2 | 3;
  const questions: Question[] = facts.flatMap((f, i): Question[] => [
    { id: `${id}.q${i * 2 + 1}`, facts: [f.id], type: 'single', level: level(i), stem: `${id}: what is the value of number ${i}?`, options: [`value ${i}`, `value ${i + 50}`, `value ${i + 60}`, `value ${i + 70}`, ...(i % 2 ? [`value ${i + 80}`, `value ${i + 90}`] : [])], answer: [0], explain: 'Because it is.' },
    i % 3 === 0 ? { id: `${id}.q${i * 2 + 2}`, facts: [f.id], type: 'multi', level: level(i + 1), stem: `${id}: which TWO describe number ${i}?`, options: ['It is a number', 'It is a goose', `It is value ${i}`, 'It is a letter'], answer: [0, 2], explain: 'Two of them fit.' }
      : { id: `${id}.q${i * 2 + 2}`, facts: [f.id], type: 'tf', level: level(i + 1), stem: `${id}: number ${i} has a value.`, options: ['True', 'False'], answer: [0], explain: 'It does.' },
    ...(id === 'five' && i > 1 ? [] : [exam(id, f.id, i, level(i + 2))]), // too few in the last topic, so that a test has to fall back on ordinary ones
  ]);
  const lessons = Array.from({ length: Math.ceil(n / 4) }, (_, l) => ({ title: `${id} part ${l + 1}`, facts: facts.slice(l * 4, l * 4 + 4).map(f => f.id) }));
  return { topic: { id, chapter, order, title: `Topic ${id}`, emoji: '🧭', summary: 'A made-up topic.', story: 'Once upon a time there was a **test** with a story.', lessons }, facts, questions };
}
export default [topic('one', 1, 1, 4), topic('two', 2, 1, 4), topic('three-a', 3, 1, 12), topic('three-b', 3, 2, 12), topic('four', 4, 1, 12), topic('five', 5, 1, 12)] as unknown[];

/** Rounds for "Tell them apart": one big group, a small one with few clues, and two groups in which one fact has two names. Sets one and five have none. */
const TREES = ['Alder', 'Birch', 'Cedar', 'The Damson', 'Elm'];
const group = (id: string, ask: string, facts: number[], clues = 3) => ({ ask, items: facts.map((i, n) => ({ fact: `${id}.fact-${i}`, label: TREES[n]!, clues: [`It is number ${i} in the row.`, `Exactly ${i} geese live next to it, and they have done so for as long as anybody knows.`, `It was planted ${i} years after the pond was dug.`].slice(0, clues) })) });
export const mixups: MixFile[] = [{ set: 'two', groups: [group('two', 'Which tree?', [0, 1, 2, 3], 2)] }, { set: 'three-a', groups: [group('three-a', 'Which tree came first?', [0, 1, 2]), group('three-a', 'Which tree came later?', [2, 3, 4])] }, { set: 'three-b', groups: [group('three-b', 'Which tree?', [1, 2, 3])] }, { set: 'four', groups: [group('four', 'Which tree?', [0, 1, 2, 3, 4])] }];
