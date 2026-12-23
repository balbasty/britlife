import type { Content } from './content';
import { MAP, onMap, project } from './grid';
import type { ChapterId, Fact, NamedPlace } from './types';

/** Every place in a fact, main one first. */
export const placesOf = (f: Fact): NamedPlace[] => f.places ?? (f.place ? [f.place] : []);
export const shortName = (name: string) => name.split(/,| \(/)[0]!;

export interface Run { text: string; bold: boolean }
export interface Piece { runs: Run[]; place?: number }
const letter = /[\p{L}\p{N}]/u;
/** Splits a fact's text so that the first mention of each place can be pointed at. Bold may start or stop inside a name. */
export function linkPlaces(text: string, places: NamedPlace[]): Piece[] {
  const runs = text.split(/\*\*(.+?)\*\*/g).map((t, i) => ({ text: t, bold: i % 2 === 1 })), plain = runs.map(r => r.text).join('');
  const slice = (from: number, to: number): Run[] => {
    let at = 0;
    return runs.flatMap(r => { const a = Math.max(from, at), b = Math.min(to, at + r.text.length), t = b > a ? [{ text: r.text.slice(a - at, b - at), bold: r.bold }] : []; at += r.text.length; return t; });
  };
  const found: { from: number; to: number; place: number }[] = [];
  const longest = places.map((p, place) => ({ place, word: p.match ?? p.name })).sort((a, b) => b.word.length - a.word.length); // "New York" before "York"
  for (const { place, word } of longest) {
    for (let i = plain.indexOf(word); i >= 0; i = plain.indexOf(word, i + 1)) {
      const to = i + word.length;
      if (letter.test(plain[i - 1] ?? '') || letter.test(plain[to] ?? '') || found.some(f => i < f.to && f.from < to)) continue;
      found.push({ from: i, to, place });
      break;
    }
  }
  const out: Piece[] = [];
  let at = 0;
  for (const f of found.sort((a, b) => a.from - b.from)) { if (f.from > at) out.push({ runs: slice(at, f.from) }); out.push({ runs: slice(f.from, f.to), place: f.place }); at = f.to; }
  if (at < plain.length) out.push({ runs: slice(at, plain.length) });
  return out;
}

export interface Box { x: number; y: number; w: number; h: number }
export interface Point { x: number; y: number }
/** The part of the map that shows every point with room around it, never so close that the coast is out of sight. */
export function fit(points: Point[], aspect: number, least = 300): Box {
  const xs = points.map(p => p.x), ys = points.map(p => p.y), x = Math.min(...xs), y = Math.min(...ys), bw = Math.max(...xs) - x, bh = Math.max(...ys) - y;
  const w = Math.max(bw * 1.45 + 60, (bh * 1.3 + 60) * aspect, least), h = w / aspect;
  const inside = (mid: number, len: number, from: number, all: number) => (len >= all ? from + (all - len) / 2 : Math.min(from + all - len, Math.max(from, mid - len / 2)));
  return { x: inside(x + bw / 2, w, MAP.x, MAP.w), y: inside(y + bh / 2, h, MAP.y, MAP.h), w, h };
}
/** Nudges neighbours apart until each can be tapped, staying inside the frame. */
export function spread(points: Point[], gap: number, w: number, h: number): Point[] {
  const out = points.map(p => ({ ...p })), edge = 11;
  for (let n = 0; n < 60; n++) {
    let still = true;
    out.forEach((a, i) => out.slice(i + 1).forEach(b => {
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d >= gap - 0.5) return;
      still = false;
      const ux = d ? (b.x - a.x) / d : 1, uy = d ? (b.y - a.y) / d : 0, by = (gap - d) / 2;
      a.x -= ux * by; a.y -= uy * by; b.x += ux * by; b.y += uy * by;
    }));
    for (const p of out) { p.x = Math.min(w - edge, Math.max(edge, p.x)); p.y = Math.min(h - edge, Math.max(edge, p.y)); }
    if (still) break;
  }
  return out;
}
const meet = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
/** Labels that fit beside their pin without touching another pin or label. The chosen one always gets its label, and clashing ones give way. */
export function labels(points: Point[], widths: number[], line: number, w: number, h: number, chosen: number | null): (Box | null)[] {
  const pins = points.map(p => ({ x: p.x - 9, y: p.y - 9, w: 18, h: 18 }));
  const tries = (i: number): Box[] => {
    const p = points[i]!, lw = Math.min(widths[i]!, w - 4), box = (x: number, y: number) => ({ x, y, w: lw, h: line });
    return [box(p.x + 12, p.y - line / 2), box(p.x - 12 - lw, p.y - line / 2), box(p.x - lw / 2, p.y + 11), box(p.x - lw / 2, p.y - 11 - line)];
  };
  const inside = (b: Box) => b.x >= 1 && b.y >= 1 && b.x + b.w <= w - 1 && b.y + b.h <= h - 1;
  const out: (Box | null)[] = points.map(() => null);
  const free = (i: number) => tries(i).find(b => inside(b) && !pins.some((p, j) => j !== i && meet(p, b)) && !out.some(o => o && meet(o, b))) ?? null;
  points.forEach((_, i) => { out[i] = free(i); });
  if (chosen !== null && points[chosen] && !out[chosen]) {
    const t = tries(chosen), b = t.find(x => inside(x) && !pins.some((p, j) => j !== chosen && meet(p, x))) ?? t.find(inside) ?? { ...t[2]!, x: Math.min(w - t[2]!.w - 2, Math.max(2, t[2]!.x)), y: Math.min(h - line - 2, t[2]!.y) };
    out.forEach((o, j) => { if (o && meet(o, b)) out[j] = null; });
    out[chosen] = b;
  }
  return out;
}

export interface Spot { id: string; name: string; x: number; y: number; facts: Fact[]; chapter: ChapterId }

/** Groups facts that share a spot (within 2 km), and separates places the map does not cover. */
export function spots(c: Content, keep: (f: Fact) => boolean = () => true): { mapped: Spot[]; beyond: Spot[] } {
  const mapped: Spot[] = [], beyond: Spot[] = [];
  for (const f of c.facts.values()) {
    if (!keep(f)) continue;
    placesOf(f).forEach(({ lat, lon, name }, i) => {
      const list = onMap(lat, lon) ? mapped : beyond, [x, y] = project(lat, lon);
      const at = list.find(s => (list === mapped ? Math.hypot(s.x - x, s.y - y) < 2 : s.name === name));
      if (!at) list.push({ id: i ? `${f.id}/${i}` : f.id, name, x, y, facts: [f], chapter: c.topicOf.get(f.id)!.chapter });
      else if (!at.facts.includes(f)) at.facts.push(f);
    });
  }
  return { mapped, beyond };
}

const plainName = (s: Spot) => shortName(s.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^the /, '');
/** "Where is X?" is only fair when X is in one place. Two spots in the same town count as one, asked once. */
export const oneAnswer = (all: Spot[]): Spot[] => all.filter((s, i) => all.every((o, j) => o === s || plainName(o) !== plainName(s) || (i < j && Math.hypot(o.x - s.x, o.y - s.y) < 15)));

/** Pins for one map question. They must be far enough apart to tap on a phone and to be fair. */
export function mapRound(all: Spot[], target: Spot, n: number, minKm: number, mix: <T>(a: T[]) => T[]): Spot[] {
  const out = [target];
  for (const s of mix(all.filter(x => x.name !== target.name))) {
    if (out.every(o => Math.hypot(o.x - s.x, o.y - s.y) >= minKm)) out.push(s);
    if (out.length === n) break;
  }
  return mix(out);
}
export function cluster<T extends { x: number; y: number }>(items: T[], gap: number): T[][] {
  const groups: { x: number; y: number; items: T[] }[] = [];
  for (const i of items) {
    const g = groups.find(o => Math.hypot(o.x - i.x, o.y - i.y) < gap);
    if (g) { g.items.push(i); const n = g.items.length; g.x += (i.x - g.x) / n; g.y += (i.y - g.y) / n; }
    else groups.push({ x: i.x, y: i.y, items: [i] });
  }
  return groups.map(g => g.items);
}
