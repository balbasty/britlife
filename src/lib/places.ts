import type { Content } from './content';
import { onMap, project } from './grid';
import type { ChapterId, Fact } from './types';

export interface Spot { id: string; name: string; x: number; y: number; facts: Fact[]; chapter: ChapterId }

/** Groups facts that share a spot (within 2 km), and separates places the map does not cover. */
export function spots(c: Content, keep: (f: Fact) => boolean = () => true): { mapped: Spot[]; beyond: Spot[] } {
  const mapped: Spot[] = [], beyond: Spot[] = [];
  for (const f of c.facts.values()) {
    if (!f.place || !keep(f)) continue;
    const { lat, lon, name } = f.place, list = onMap(lat, lon) ? mapped : beyond;
    const [x, y] = project(lat, lon);
    const at = list.find(s => (list === mapped ? Math.hypot(s.x - x, s.y - y) < 2 : s.name === name));
    if (at) at.facts.push(f);
    else list.push({ id: f.id, name, x, y, facts: [f], chapter: c.topicOf.get(f.id)!.chapter });
  }
  return { mapped, beyond };
}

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
