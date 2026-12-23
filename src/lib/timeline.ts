import type { Content } from './content';
import type { Fact } from './types';

export interface Era { id: string; name: string; short: string; from: number; to: number }
export const THIS_YEAR = new Date().getFullYear();
export const ERAS: Era[] = [
  { id: 'prehistory', name: 'Stone, Bronze and Iron Ages', short: 'Prehistory', from: -10000, to: 43 },
  { id: 'roman', name: 'Roman Britain', short: 'Romans', from: 43, to: 410 },
  { id: 'saxon', name: 'Anglo-Saxons and Vikings', short: 'Saxons', from: 410, to: 1066 },
  { id: 'medieval', name: 'The Middle Ages', short: 'Medieval', from: 1066, to: 1485 },
  { id: 'tudor', name: 'The Tudors', short: 'Tudors', from: 1485, to: 1603 },
  { id: 'stuart', name: 'The Stuarts and Civil War', short: 'Stuarts', from: 1603, to: 1714 },
  { id: 'georgian', name: 'Georgian Britain', short: 'Georgians', from: 1714, to: 1837 },
  { id: 'victorian', name: 'The Victorians', short: 'Victorians', from: 1837, to: 1901 },
  { id: 'wars', name: 'Two world wars', short: 'Wars', from: 1901, to: 1945 },
  { id: 'modern', name: 'Since 1945', short: 'Since 1945', from: 1945, to: THIS_YEAR + 1 },
];
export const eraOf = (year: number): Era => ERAS.find(e => year < e.to) ?? ERAS[ERAS.length - 1]!;
export type Dated = Fact & { year: number };
export const isDated = (f: Fact): f is Dated => typeof f.year === 'number';
export const datedFacts = (c: Content): Dated[] => [...c.facts.values()].filter(isDated).sort((a, b) => a.year - b.year);

export function yearText(f: Pick<Fact, 'year' | 'yearEnd' | 'yearLabel'>): string {
  if (f.yearLabel) return f.yearLabel;
  if (f.year === undefined) return '';
  const one = (y: number) => (y < 0 ? `${-y} BC` : y < 500 ? `AD ${y}` : `${y}`);
  return f.yearEnd !== undefined && f.yearEnd !== f.year ? `${one(f.year)} – ${one(f.yearEnd)}` : one(f.year);
}

/** Position 0-1 with every era given equal room, so 1950 and 4000 BC are both readable. */
export function evenPosition(year: number): number {
  const era = eraOf(year), i = ERAS.indexOf(era);
  let t = Math.min(1, Math.max(0, (year - era.from) / (era.to - era.from)));
  if (era.id === 'prehistory') t = t ** 2;
  return (i + t) / ERAS.length;
}
export function truePosition(year: number): number {
  const from = ERAS[0]!.from, to = THIS_YEAR + 1;
  return Math.min(1, Math.max(0, (year - from) / (to - from)));
}

/** The nearest well-known events either side: "after X, before Y" is easier to hold on to than a bare number. */
export function neighbours(all: Dated[], f: Dated): { before?: Dated; after?: Dated } {
  const known = all.filter(x => x.id !== f.id && firm(x) && x.importance >= 2 && !/\d{3}/.test(x.title));
  return { before: known.filter(x => x.year < f.year).at(-1), after: known.find(x => x.year > f.year) };
}

/** A date firm enough to order by: "19th century" or "1960s" would make the right gap a matter of opinion. */
const firm = (f: Dated) => !f.yearLabel || f.yearLabel.includes(String(Math.abs(f.year)));

/** Events for one ordering round: far enough apart to be fair, with titles that do not give the date away. */
export function orderingRound(pool: Dated[], n: number, mix: <T>(a: T[]) => T[]): Dated[] {
  const out: Dated[] = [];
  for (const f of mix(pool.filter(x => firm(x) && !/\d{3}|century/i.test(x.title)))) {
    const gap = f.year < 1000 ? 60 : 8;
    if (out.every(o => Math.abs(o.year - f.year) >= gap && !(o.year <= (f.yearEnd ?? f.year) && f.year <= (o.yearEnd ?? o.year)) && o.title !== f.title)) out.push(f);
    if (out.length === n) break;
  }
  return out;
}
