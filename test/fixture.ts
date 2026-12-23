import type { Fact, Question, TopicFile } from '../src/lib/types';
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
function topic(id: string, chapter: 1 | 2 | 3 | 4 | 5, order: number, n: number): TopicFile {
  const facts: Fact[] = Array.from({ length: n }, (_, i) => {
    const p = PLACES[(Math.floor(i / 3) + chapter) % PLACES.length]!;
    return {
      id: `${id}.fact-${i}`, title: `${id} item ${'abcdefghijklmnopqrstuvwxyz'[i]}`, text: `The **answer** to number ${i} in ${id} is value ${i}, and nothing else will do here.`, hook: `Picture ${i} geese.`, emoji: '🦢', importance: ((i % 3) + 1) as 1 | 2 | 3,
      ...(i % 2 ? { year: 1000 + chapter * 100 + i * 17 } : {}), ...(i % 3 === 0 ? { place: i === 0 && PAIRS[id] ? { name: PAIRS[id][0]![0], lat: PAIRS[id][0]![1], lon: PAIRS[id][0]![2] } : { name: `${p[0]} ${id}`, lat: p[1] + i / 20, lon: p[2] } } : {}), ...(i < 5 ? { contrast: id } : {}), ...(i === 0 && PAIRS[id] ? { places: PAIRS[id].map(([name, lat, lon, match]) => ({ name, lat, lon, ...(match ? { match } : {}) })), text: PAIRS_TEXT } : {}),
      ...(i < 5 ? { cue: `value number ${WORDS[i]}` } : {}), ...(i < 7 ? { image: { file: `${id}.fact-${i}.svg`, alt: `A row of ${WORDS[i]} dots`, look: `Count the dots: ${WORDS[i]} of them.`, quiz: i < 5 } } : {}), ...(i === 0 ? { note: 'This has since changed.' } : {}),
    };
  });
  const questions: Question[] = facts.flatMap((f, i): Question[] => [
    { id: `${id}.q${i * 2 + 1}`, facts: [f.id], type: 'single', stem: `${id}: what is the value of number ${i}?`, options: [`value ${i}`, `value ${i + 50}`, `value ${i + 60}`, `value ${i + 70}`], answer: [0], explain: 'Because it is.' },
    i % 3 === 0 ? { id: `${id}.q${i * 2 + 2}`, facts: [f.id], type: 'multi', stem: `${id}: which TWO describe number ${i}?`, options: ['It is a number', 'It is a goose', `It is value ${i}`, 'It is a letter'], answer: [0, 2], explain: 'Two of them fit.' }
      : { id: `${id}.q${i * 2 + 2}`, facts: [f.id], type: 'tf', stem: `${id}: number ${i} has a value.`, options: ['True', 'False'], answer: [0], explain: 'It does.' },
  ]);
  const lessons = Array.from({ length: Math.ceil(n / 4) }, (_, l) => ({ title: `${id} part ${l + 1}`, facts: facts.slice(l * 4, l * 4 + 4).map(f => f.id) }));
  return { topic: { id, chapter, order, title: `Topic ${id}`, emoji: '🧭', summary: 'A made-up topic.', story: 'Once upon a time there was a **test** with a story.', lessons }, facts, questions };
}
export default [topic('one', 1, 1, 4), topic('two', 2, 1, 4), topic('three-a', 3, 1, 12), topic('three-b', 3, 2, 12), topic('four', 4, 1, 12), topic('five', 5, 1, 12)] as unknown[];
