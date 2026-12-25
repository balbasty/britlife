import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { ChapterId } from '../lib/types';

/** Renders **bold** as real elements; everything else stays plain text. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

const ICONS = {
  today: 'M12 3v2M12 19v2M4.9 5.6l1.4 1.4M17.7 17l1.4 1.4M3 12h2M19 12h2M4.9 18.4 6.3 17M17.7 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  learn: 'M12 6.5C10 5 7 4.5 3.5 5v13.5c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500ZM12 6.500V20',
  practise: 'M4 20l1-4L16.500 4.500a2.100 2.100 0 0 1 3 3L8 19l-4 1ZM14.500 6.500l3 3',
  explore: 'M3.500 6.500 9 4l6 2.500L20.500 4v13.500L15 20l-6-2.500L3.500 20V6.500ZM9 4v13.500M15 6.500V20',
  progress: 'M4 20h16M6.500 20v-6M12 20V9M17.500 20V4.500',
  mock: 'M8 5H5.500v15.500h13V5H16M8.500 3.500h7v3.500h-7V3.500ZM8.500 13.500l2.300 2.300 4.700-4.800',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M17 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  close: 'M6 6l12 12M18 6 6 18', back: 'M14.500 5.500 8 12l6.500 6.500', next: 'M9.500 5.500 16 12l-6.500 6.500', tick: 'M5 12.500l4.500 4.500L19 7.500',
  cross: 'M7 7l10 10M17 7 7 17', flag: 'M6 21V4M6 4.500h11.500l-2.500 4 2.500 4H6', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', pin: 'M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21ZM14.500 9.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0Z',
  share: 'M8 10H5.500v10.500h13V10H16M12 15V3.500M8.200 7 12 3.200 15.800 7', more: 'M6.3 12a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0ZM13.3 12a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0ZM20.3 12a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0Z', dots: 'M13.3 5a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0ZM13.3 12a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0ZM13.3 19a1.300 1.300 0 1 1-2.600 0 1.300 1.300 0 0 1 2.600 0Z', menu: 'M4 7h16M4 12h16M4 17h16', addto: 'M5.500 4h13A1.500 1.500 0 0 1 20 5.500v13a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18.500v-13A1.500 1.500 0 0 1 5.500 4ZM12 8.500v7M8.500 12h7',
  install: 'M12 3.500v9.500M8.200 9.500 12 13.300l3.800-3.800M4 15v5h16v-5', phone: 'M8 3h8a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 16 21H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3ZM10.500 18h3', laptop: 'M5.500 5h13v10.500h-13V5ZM3 19h18', star: 'm12 4 2.500 5.200 5.700.8-4.100 4 1 5.700L12 17l-5.100 2.700 1-5.700-4.100-4 5.700-.8L12 4Z', compass: 'M20.500 12a8.500 8.500 0 1 1-17 0 8.500 8.500 0 0 1 17 0ZM15.500 8.500l-2 5-5 2 2-5 5-2Z',
  clock: 'M12 7.500V12l3 2M20.500 12a8.500 8.500 0 1 1-17 0 8.500 8.500 0 0 1 17 0Z', whole: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', swap: 'M4 8h14l-3.500-3.500M20 16H6l3.500 3.500', info: 'M12 11v5.500M12 7.500v.1M20.500 12a8.500 8.500 0 1 1-17 0 8.500 8.500 0 0 1 17 0Z',
};
export type IconName = keyof typeof ICONS;
export const Icon = ({ name, size = 24 }: { name: IconName; size?: number }) => (
  <svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} /></svg>
);
export const Emoji = ({ e, class: c = '' }: { e: string; class?: string }) => <span class={`emoji ${c}`} aria-hidden="true">{e}</span>;

export const hue = (ch: ChapterId) => `ch${ch}`;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** “12 facts, 40 answers and 1 practice test”, leaving out what there is none of. */
export function amount({ facts, answers, mocks }: { facts: number; answers: number; mocks: number }): string {
  const parts = [facts && plural(facts, 'fact'), answers && plural(answers, 'answer'), mocks && plural(mocks, 'practice test')].filter(Boolean);
  return parts.length ? parts.join(', ').replace(/, ([^,]*)$/, ' and $1') : 'no answers yet';
}

export function Bar({ value, label }: { value: number; label: string }) {
  return <div class="bar" role="img" aria-label={label}><span style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%` }} /></div>;
}

/** Page heading. Takes focus when the page opens so keyboard and screen-reader users start in the right place. */
export function Title({ children, sub }: { children: ComponentChildren; sub?: ComponentChildren }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <header class="title"><h1 ref={ref} tabIndex={-1}>{children}</h1>{sub && <p>{sub}</p>}</header>;
}

/** Keyboard shortcuts for a screen. Typing in a field and browser shortcuts are left alone. */
export function useKeys(handler: (key: string, e: KeyboardEvent) => void) {
  const latest = useRef(handler);
  latest.current = handler;
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (document.querySelector('dialog[open]')) return; // the screen underneath waits
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || (el.matches?.('input:not([type=radio]):not([type=checkbox]), textarea, select'))) return;
      if (e.key === 'Enter' && el.closest?.('a, button, summary, [role=button]')) return; // it already does something
      latest.current(e.key, e);
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
}

export function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, set] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => set({ w: el.clientWidth, h: el.clientHeight });
    read();
    const o = new ResizeObserver(read);
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, size] as const;
}
export const calm = () => document.documentElement.dataset.motion === 'reduced';

/** Native dialog gives focus trapping and Escape for free. With `close` it is something to look at: a cross or a tap outside puts it away. */
export function Dialog({ title, children, onClose, size = '', close = false }: { title: string; children: ComponentChildren; onClose: () => void; size?: '' | 'wide' | 'picture' | 'howto'; close?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => { ref.current?.showModal(); }, []); // before it is painted, so that a quick Escape finds it open
  const heading = <h2>{title}</h2>;
  return <dialog ref={ref} class={size} aria-label={title} onClose={onClose} onClick={e => { if (close && e.target === e.currentTarget) ref.current?.close(); }}>
    {close ? <><div class="dialog-head">{heading}<button type="button" class="iconbtn" aria-label="Close" onClick={() => ref.current?.close()}><Icon name="close" /></button></div><div class="dialog-body">{children}</div></> : <>{heading}{children}</>}</dialog>;
}
