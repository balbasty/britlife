import { useEffect, useState } from 'preact/hooks';
import type { Fact } from '../lib/types';
import { Dialog, Emoji, Icon } from './bits';

export const pictureUrl = (file: string) => `./pictures/${file}`;

// A picture that cannot be fetched gives way to the emoji everywhere at once, until there is a connection again.
const broken = new Set<string>(), watching = new Set<() => void>();
const tell = () => watching.forEach(f => f());
const fail = (file: string) => { if (!broken.has(file)) { broken.add(file); tell(); } };
addEventListener('online', () => { broken.clear(); tell(); });

/** The fact's picture, or null when it has none that works. */
export function usePicture(fact: Fact) {
  const [, redraw] = useState(0), file = fact.image?.file;
  useEffect(() => { if (!file) return; const f = () => redraw(n => n + 1); watching.add(f); return () => { watching.delete(f); }; }, [file]);
  return fact.image && !broken.has(fact.image.file) ? fact.image : null;
}
const Img = ({ file, alt, eager }: { file: string; alt: string; eager?: boolean }) => (
  <img src={pictureUrl(file)} alt={alt} width={400} height={300} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} onError={() => fail(file)} />
);

/** Small cue beside a title that already says what it is, so it is hidden from screen readers. */
export function Thumb({ fact }: { fact: Fact }) {
  const p = usePicture(fact);
  return <span class="thumb" aria-hidden="true">{p ? <Img file={p.file} alt="" /> : <Emoji e={fact.emoji} />}</span>;
}
/** In a question the drawing is described when it cannot be shown, because an emoji could give the answer away. */
export function Clue({ fact }: { fact: Fact }) {
  const p = usePicture(fact);
  return <span class="thumb">{p ? <Img file={p.file} alt={p.alt} eager /> : <span class="described">{fact.image?.alt}</span>}</span>;
}
/** The picture itself. Tap to see it large, with a line on what is in it. */
export function BigPicture({ fact, eager }: { fact: Fact; eager?: boolean }) {
  const [open, setOpen] = useState(false), p = usePicture(fact);
  if (!p) return null;
  return <>
    <button type="button" class="enlarge" aria-haspopup="dialog" onClick={() => setOpen(true)}><Img file={p.file} alt={p.alt} eager={eager} /><span class="sr">Enlarge picture</span><Icon name="whole" size={18} /></button>
    {open && <Dialog title={fact.title} size="picture" close onClose={() => setOpen(false)}><Img file={p.file} alt={p.alt} eager /><p>{p.look}</p></Dialog>}
  </>;
}

const asked = new Set<string>();
/** Asks for pictures before they are needed, so that the next lesson has them without a connection. */
export function fetchAhead(facts: (Fact | undefined)[]) {
  const sw = navigator.serviceWorker, files = facts.flatMap(f => f?.image?.file ?? []);
  const ask = () => files.filter(f => !asked.has(f)).forEach(f => { asked.add(f); fetch(pictureUrl(f)).catch(() => asked.delete(f)); });
  if (sw?.controller) ask();
  else sw?.addEventListener('controllerchange', ask, { once: true }); // the very first visit: nothing is there to keep them yet
}
