import { useEffect, useRef, useState } from 'preact/hooks';
import { cueDiff, lineUp } from '../lib/mixups';
import { placesOf } from '../lib/places';
import { yearText } from '../lib/timeline';
import type { Fact } from '../lib/types';
import { Icon, Rich } from './bits';
import { FactCard, factHue } from './FactView';
import { BigPicture, Thumb, usePicture } from './Picture';

const MOST = 3;
/** Look-alikes next to each other. Any of them opens; two or three can be put under the magnifying glass. */
export function Lineup({ set, compare = [], from }: { set: { id: string; facts: Fact[] }; compare?: string[]; from?: string }) {
  const facts = lineUp(set.facts), [picked, setPicked] = useState(compare.length ? compare : from ? [from] : []);
  const [view, setView] = useState<'all' | 'compare' | Fact>(compare.length > 1 ? 'compare' : 'all');
  const top = useRef<HTMLDivElement>(null), last = useRef<string | null>(null), started = useRef(false);
  const pick = (id: string) => setPicked(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id].slice(-MOST)));
  useEffect(() => { // each view starts at its top, and going back returns to the card that was opened
    if (!started.current) { started.current = true; if (from && view === 'all') top.current?.querySelector(`[data-fact="${CSS.escape(from)}"]`)?.scrollIntoView({ block: 'center' }); return; }
    const back = view === 'all' && last.current ? top.current?.querySelector<HTMLElement>(`[data-fact="${CSS.escape(last.current)}"] .member-open`) : null;
    if (back) { back.focus({ preventScroll: true }); back.scrollIntoView({ block: 'center' }); } else { top.current?.focus({ preventScroll: true }); top.current?.scrollIntoView({ block: 'start' }); }
  }, [view]);
  const back = <button type="button" class="backlink" onClick={() => setView('all')}><Icon name="back" size={20} /> The whole line-up</button>;
  return (
    <div class="lineup" ref={top} tabIndex={-1}>
      {typeof view === 'object' ? <>{back}<FactCard fact={view} lineup={false} /></>
        : view === 'compare' ? <>{back}<Close facts={facts.filter(f => picked.includes(f.id))} /></>
        : <>
          <p class="soft">{facts.some(f => f.year !== undefined) ? 'Oldest first. ' : ''}Tap one to read about it, or tick two or three to compare.</p>
          <ul class="members">{facts.map(f => (
            <li key={f.id} data-fact={f.id} class={`${factHue(f)} ${picked.includes(f.id) ? 'on' : ''}`}>
              <button type="button" class="member-open" onClick={() => { last.current = f.id; setView(f); }}><Thumb fact={f} /><b>{f.title}</b>{f.cue && <span class="tell">{f.cue}</span>}{f.year !== undefined && <small>{yearText(f)}</small>}</button>
              <label class="check"><input type="checkbox" checked={picked.includes(f.id)} onChange={() => pick(f.id)} /> Compare<span class="sr"> {f.title}</span></label>
            </li>))}</ul>
          {picked.length > 1 && <div class="pickbar"><button type="button" class="btn main" onClick={() => { last.current = null; setView('compare'); }}>Compare these {picked.length}</button></div>}
        </>}
    </div>
  );
}

function Close({ facts }: { facts: Fact[] }) {
  const cues = cueDiff(facts.map(f => f.cue ?? ''));
  return <ul class={`close n${facts.length}`}>{facts.map((f, i) => <li key={f.id} class={factHue(f)}><Shown fact={f} /><div>
    <h3>{f.title}</h3>
    {f.cue && <p class="tell">{cues[i]!.map((w, j) => (w.own ? <mark key={j}>{w.text}</mark> : w.text))}</p>}
    {(f.year !== undefined || f.place) && <p class="whenwhere">{f.year !== undefined && <span><Icon name="clock" size={18} /> {yearText(f)}</span>}{f.place && <span><Icon name="pin" size={18} /> {placesOf(f).map(p => p.name).join(', ')}</span>}</p>}
    <p><Rich text={f.text} /></p>
  </div></li>)}</ul>;
}
function Shown({ fact }: { fact: Fact }) {
  const p = usePicture(fact);
  return <figure>{p ? <><BigPicture fact={fact} eager /><figcaption>{p.look}</figcaption></> : <Thumb fact={fact} />}</figure>;
}
