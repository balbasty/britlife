import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import land from '../data/uk-map.json';
import { MAP, TOP, onMap, project } from '../lib/grid';
import type { Place } from '../lib/types';
import { Icon, useSize } from './bits';

const letters = (e: number, n: number) => {
  const a = 19 - n - ((19 - n) % 5) + Math.floor((e + 10) / 5), b = (((19 - n) * 5) % 25) + (e % 5);
  return [a, b].map(i => String.fromCharCode(65 + i + (i > 7 ? 1 : 0))).join('');
};
const SQUARES = Array.from({ length: 7 * 13 }, (_, i) => ({ e: i % 7, n: Math.floor(i / 7) }));

/** Land and the Ordnance Survey 100 km grid. Must sit inside an <svg> using kilometre units. */
export function Land({ grid = true, scale = 1 }: { grid?: boolean; scale?: number }) {
  const size = Math.min(16, 13 / scale); // labels stay small however far in you zoom
  return <g>
    <path class="m-ireland" d={land.IRL} />
    {(['ENG', 'SCT', 'WLS', 'NIR', 'IMN'] as const).map(id => <path key={id} class={`m-land m-${id}`} d={land[id]} />)}
    {grid && <g class="m-grid">
      <path d={Array.from({ length: 34 }, (_, i) => `M${(i - 13) * 100} -900V${TOP + 900}`).join('') + Array.from({ length: 30 }, (_, i) => `M-1300 ${TOP + 800 - i * 100}H2000`).join('')} />
      {SQUARES.map(({ e, n }) => <text key={e * 20 + n} x={e * 100 + size / 3} y={TOP - n * 100 - 100 + size * 1.1} font-size={size}>{letters(e, n)}</text>)}
    </g>}
  </g>;
}

/** Small locator map: whole country so the position is remembered in relation to its outline. */
export function MiniMap({ place }: { place: Place }) {
  if (!onMap(place.lat, place.lon)) return <p class="offmap"><Icon name="pin" size={20} /> {place.name}</p>;
  const [x, y] = project(place.lat, place.lon), top = y < 260 ? 0 : 240;
  return (
    <figure class="minimap">
      <svg viewBox={`${MAP.x} ${top} ${MAP.w} ${MAP.h - top}`} role="img" aria-label={`Map of the UK with ${place.name} marked`}>
        <Land grid={false} />
        <path class="m-cross" d={`M${x} ${top}V${y - 34}M${x} ${y + 34}V${TOP + 10}M-300 ${y}H${x - 34}M${x + 34} ${y}H760`} />
        <circle class="m-halo" cx={x} cy={y} r="34" /><circle class="m-dot" cx={x} cy={y} r="15" />
      </svg>
      <figcaption>{place.name}</figcaption>
    </figure>
  );
}

export interface View { k: number; x: number; y: number } // screen = km * k + offset
const MAX_ZOOM = 16;

/**
 * Pan and zoom surface. Children get the current view and place real HTML buttons on top, so pins keep a full-size
 * touch target at every zoom and work with a keyboard.
 */
export function MapView({ children, fixed = false, focus, label }: { children: (v: View, size: { w: number; h: number }) => ComponentChildren; fixed?: boolean; focus?: { x: number; y: number; w: number; h: number; key: string } | null; label: string }) {
  const [ref, size] = useSize<HTMLDivElement>();
  const base = Math.min(size.w / MAP.w, size.h / MAP.h) || 0.3;
  const [view, setView] = useState<View | null>(null);
  const home: View = { k: base, x: (size.w - MAP.w * base) / 2 - MAP.x * base, y: (size.h - MAP.h * base) / 2 };
  const v = view && !fixed ? view : home;
  const live = useRef(v);
  live.current = v;
  const clamp = (n: View): View => {
    const k = Math.min(base * MAX_ZOOM, Math.max(base, n.k));
    const keep = (o: number, screen: number, a: number, len: number) => Math.min(screen / 2 - a * k, Math.max(screen / 2 - (a + len) * k, o));
    return { k, x: keep(n.x, size.w, MAP.x, MAP.w), y: keep(n.y, size.h, MAP.y, MAP.h) };
  };
  const zoomAt = (factor: number, cx = size.w / 2, cy = size.h / 2, from = live.current) => {
    const k = Math.min(base * MAX_ZOOM, Math.max(base, from.k * factor)), f = k / from.k;
    const next = clamp({ k, x: cx - (cx - from.x) * f, y: cy - (cy - from.y) * f });
    live.current = next;
    setView(next);
  };
  useEffect(() => {
    if (!focus || !size.w) return setView(null);
    const k = Math.min(base * MAX_ZOOM, size.w / (focus.w + 30), size.h / (focus.h + 30));
    setView(clamp({ k, x: size.w / 2 - (focus.x + focus.w / 2) * k, y: size.h / 2 - (focus.y + focus.h / 2) * k }));
  }, [focus?.key, size.w, size.h]);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(0);
  const at = (e: PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const move = (e: PointerEvent) => {
    const old = pointers.current.get(e.pointerId);
    if (!old || fixed) return;
    const now = at(e);
    moved.current += Math.hypot(now.x - old.x, now.y - old.y);
    if (moved.current < 6) return; // still a tap: leave it for the pin underneath
    if (!ref.current!.hasPointerCapture(e.pointerId)) ref.current!.setPointerCapture(e.pointerId);
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, now);
    let next = { ...live.current };
    if (other) {
      const f = Math.hypot(now.x - other.x, now.y - other.y) / Math.max(1, Math.hypot(old.x - other.x, old.y - other.y));
      const k = Math.min(base * MAX_ZOOM, Math.max(base, next.k * f)), g = k / next.k;
      const mid = { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 }, was = { x: (old.x + other.x) / 2, y: (old.y + other.y) / 2 };
      next = { k, x: mid.x - (was.x - next.x) * g, y: mid.y - (was.y - next.y) * g };
    } else next = { ...next, x: next.x + now.x - old.x, y: next.y + now.y - old.y };
    live.current = clamp(next);
    setView(live.current);
  };
  const lift = (e: PointerEvent) => { pointers.current.delete(e.pointerId); };
  useEffect(() => { // passive listeners cannot stop the page scrolling
    const el = ref.current;
    if (!el || fixed) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [base, size.w, size.h]);
  const key = (e: KeyboardEvent) => {
    if (fixed || e.target !== e.currentTarget) return;
    const step = 60, d: Record<string, [number, number]> = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (e.key === '+' || e.key === '=') zoomAt(1.5);
    else if (e.key === '-') zoomAt(1 / 1.5);
    else if (d[e.key]) setView(clamp({ ...v, x: v.x + d[e.key]![0], y: v.y + d[e.key]![1] }));
    else return;
    e.preventDefault();
  };
  return (
    <div class={`map ${fixed ? 'map-fixed' : ''}`}>
      <div class="map-surface" ref={ref} role="group" aria-label={label} tabIndex={fixed ? undefined : 0} onKeyDown={key}
        onPointerDown={e => { if (!pointers.current.size) moved.current = 0; pointers.current.set(e.pointerId, at(e)); }} onPointerMove={move} onPointerUp={lift} onPointerCancel={lift} onPointerLeave={lift}>
        <svg width="100%" height="100%" aria-hidden="true"><g transform={`translate(${v.x} ${v.y}) scale(${v.k})`}><Land scale={v.k} /></g></svg>
        {size.w > 0 && children(v, size)}
      </div>
      {!fixed && <div class="map-tools">
        <button type="button" class="tool" aria-label="Zoom in" onClick={() => zoomAt(1.7)}><Icon name="plus" /></button>
        <button type="button" class="tool" aria-label="Zoom out" onClick={() => zoomAt(1 / 1.7)}><Icon name="minus" /></button>
        <button type="button" class="tool" aria-label="Show the whole map" onClick={() => setView(null)}><Icon name="whole" /></button>
      </div>}
    </div>
  );
}
