// No imports and only plain types, so that scripts/validate-content.mjs can load this file as it is.

/** Function words say nothing about an answer. */
const PLAIN = new Set(['with', 'from', 'into', 'over', 'that', 'this', 'than', 'they', 'them', 'their', 'were', 'when', 'what', 'which', 'under', 'after', 'about']);
const NATIONS: Record<string, string> = {
  scottish: 'scotland', scots: 'scotland', scot: 'scotland', welsh: 'wales', irish: 'ireland', english: 'england', british: 'britain', briton: 'britain', britons: 'britain',
  roman: 'rome', romans: 'rome', danish: 'denmark', danes: 'denmark', french: 'france', spanish: 'spain', dutch: 'netherlands',
};
const words = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']s\b/g, '').match(/[a-z0-9]+/g) ?? [];
/** A word and what is left of it without a plural or adjective ending: "Elizabethan" also gives "elizabeth". */
function forms(w: string): string[] {
  const one = /[^aeiou]ies$/.test(w) ? w.replace(/ies$/, 'y') : w.replace(/(?<=ch|sh|x|ss)es$|(?<!s|u|i)s$/, '');
  const roots = ['ian', 'ean', 'an', 'n', 'ish', 'ic', 'ical', 'al', 'ial'].flatMap(end => (one.endsWith(end) && one.length - end.length >= (end === 'n' ? 5 : 4) && (end !== 'n' || /[ai]a$/.test(one.slice(0, -1))) ? [one.slice(0, -end.length)] : []));
  return [w, one, ...roots].map(f => f.replace(/(?<=.{4})e$/, ''));
}
const keys = (text: string) => new Map(words(text).filter(w => w.length > 3 && !PLAIN.has(w)).map(w => [w, new Set(forms(NATIONS[w] ?? w))]));

/** The first word of four letters or more in `text` that is also in one of the answers, plural or adjective forms included. */
export function givenAway(text: string, labels: string[]): string | null {
  const taken = new Set(labels.flatMap(l => [...keys(l).values()].flatMap(f => [...f])));
  for (const [word, all] of keys(text)) if ([...all].some(f => taken.has(f))) return word;
  return null;
}

const SMALL = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
/** Numbers in words or figures: "seventy-five candles" gives 75, and so does "75th". */
function numbers(text: string): Set<number> {
  const out = new Set((text.match(/\d+/g) ?? []).map(Number)), ws = words(text);
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i]!.replace(/tieth$/, 'ty').replace(/(?<=.{3})th$/, ''), ten = TENS.indexOf(w), unit = SMALL.indexOf(ws[i + 1] ?? '');
    if (ten >= 0) out.add((ten + 2) * 10 + (unit > 0 && unit < 10 ? (i++, unit) : 0)); else if (SMALL.includes(w)) out.add(SMALL.indexOf(w));
  }
  return out;
}
/** Does this description of a picture hold one of the answers, as a word or a number? What the question says anyway does not count. */
export function describesAnswer(alt: string, labels: string[], ask: string): boolean {
  const said = new Set([...keys(ask).values()].flatMap(f => [...f])), left = labels.map(l => words(l).filter(w => !forms(w).some(f => said.has(f))).join(' ')), counted = numbers(alt);
  return !!givenAway(alt, left) || labels.some(l => [...numbers(l)].some(n => n > 1 && counted.has(n)));
}
