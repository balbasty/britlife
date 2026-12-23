import type { ComponentChildren } from 'preact';
import { useMemo, useState } from 'preact/hooks';
import { onMap, project } from '../lib/grid';
import { fit, labels, linkPlaces, placesOf, shortName, spread } from '../lib/places';
import type { Fact } from '../lib/types';
import { Icon, Rich, calm, useSize } from './bits';
import { Land, MiniMap } from './UkMap';

/** Links the names in a text with the pins on its map. Hover and keyboard focus point; a tap or click holds. */
export function usePins(fact: Fact, start: number | null = null) {
  const places = placesOf(fact), [held, hold] = useState(start), [over, setOver] = useState<number | null>(null);
  const bind = (i: number) => ({
    'aria-pressed': held === i, 'data-on': (over ?? held) === i ? '' : undefined,
    onClick: () => hold(held === i ? null : i),
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === 'mouse') setOver(i); }, onPointerLeave: () => setOver(null),
    onFocus: (e: FocusEvent) => { if ((e.currentTarget as Element).matches(':focus-visible')) setOver(i); }, onBlur: () => setOver(null),
  });
  return { places, active: over ?? held, bind };
}
export type Pins = ReturnType<typeof usePins>;

/** On a small screen the map can be out of sight below the text that points at it. */
const reveal = (from: Element) => from.closest('.factcard, .feedback')?.querySelector('.placemap, .beyond')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
/** A span, because a real button cannot wrap over two lines or keep the comma after it. */
function PlaceName({ pins, i, children }: { pins: Pins; i: number; children: ComponentChildren }) {
  const on = pins.bind(i), press = (e: Event) => { on.onClick(); reveal(e.currentTarget as Element); };
  return <span role="button" tabIndex={0} class="placelink" {...on} onClick={press} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(e); } }}>{children}</span>;
}
/** The fact in words. With several places, each name points at its pin. */
export function FactText({ fact, pins }: { fact: Fact; pins: Pins }) {
  const pieces = useMemo(() => (pins.places.length > 1 ? linkPlaces(fact.text, pins.places) : null), [fact]);
  if (!pieces) return <Rich text={fact.text} />;
  return <>{pieces.map((p, i) => {
    const words = p.runs.map((r, j) => (r.bold ? <strong key={j}>{r.text}</strong> : r.text));
    return p.place === undefined ? words : <PlaceName key={i} pins={pins} i={p.place}>{words}</PlaceName>;
  })}</>;
}

const ASPECT = 0.92;
/** One place: the whole country, to remember where it lies. Several: all of them, as close as shows them all. */
export function FactMap({ pins }: { pins: Pins }) {
  const { places, active, bind } = pins, all = places.map((p, i) => ({ ...p, i })), here = all.filter(p => onMap(p.lat, p.lon)), beyond = all.filter(p => !here.includes(p));
  const [ref, size] = useSize<HTMLDivElement>();
  const box = useMemo(() => (places.length > 1 && here.length ? fit(here.map(p => { const [x, y] = project(p.lat, p.lon); return { x, y }; }), ASPECT, here.length > 1 ? 300 : 640) : null), [places.map(p => p.name).join()]);
  const away = beyond.length > 0 && <ul class="beyond">{beyond.map(p => <li key={p.i} class={active === p.i ? 'on' : ''}><Icon name="pin" size={20} /> {p.name}</li>)}</ul>;
  if (!box) return <>{here[0] && <MiniMap place={here[0]} />}{away}</>;
  const k = size.w / box.w, em = parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.8;
  const true_ = here.map(p => { const [x, y] = project(p.lat, p.lon); return { x: (x - box.x) * k, y: (y - box.y) * k }; });
  const at = size.w ? spread(true_, 26, size.w, size.h) : [], on = here.findIndex(p => p.i === active);
  const names = size.w ? labels(at, here.map(p => shortName(p.name).length * em * 0.52 + 10), em * 1.4, size.w, size.h, on < 0 ? null : on) : [];
  return (
    <figure class="placemap">
      <div class="placemap-area" ref={ref} role="group" aria-label={`Map of the places in this fact`}>
        <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} aria-hidden="true"><Land grid={false} />
          {k > 0 && at.map((p, i) => Math.hypot(p.x - true_[i]!.x, p.y - true_[i]!.y) > 3 && <line key={i} class="m-lead" x1={true_[i]!.x / k + box.x} y1={true_[i]!.y / k + box.y} x2={p.x / k + box.x} y2={p.y / k + box.y} />)}
        </svg>
        {names.map((b, i) => b && <span key={`n${i}`} class={`pinlabel ${i === on ? 'on' : ''}`} aria-hidden="true" style={{ left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, textAlign: b.x > at[i]!.x ? 'left' : b.x + b.w < at[i]!.x ? 'right' : 'center' }}>{shortName(here[i]!.name)}</span>)}
        {at.map((p, i) => <button key={i} type="button" class="spotpin" aria-label={here[i]!.name} style={{ left: `${p.x}px`, top: `${p.y}px` }} {...bind(here[i]!.i)}><i /></button>)}
      </div>
      <figcaption>{on >= 0 ? here[on]!.name : <span>{here.length > 1 && `${here.length} places. `}{names.every(Boolean) ? 'Tap a name to find it.' : 'Tap a pin to see its name.'}</span>}</figcaption>
      {away}
    </figure>
  );
}
