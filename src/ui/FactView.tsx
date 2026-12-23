import { useState } from 'preact/hooks';
import { content, setOf } from '../app-content';
import { setName } from '../lib/mixups';
import { adds } from '../lib/pictures';
import { isDated } from '../lib/timeline';
import type { Fact } from '../lib/types';
import { Dialog, Emoji, Icon, Rich, hue } from './bits';
import { FactMap, FactText, usePins, type Pins } from './FactMap';
import { Lineup } from './Lineup';
import { MiniTimeline } from './MiniTimeline';
import { BigPicture, usePicture } from './Picture';

export const factHue = (f: Fact) => hue(content.topicOf.get(f.id)!.chapter);
/** The picture's caption and the memory hook as one short note. `captioned` when the caption already sits under the picture. */
export function Hook({ fact, captioned = false }: { fact: Fact; captioned?: boolean }) {
  const look = usePicture(fact)?.look, extra = !look || adds(fact.hook, look);
  if (captioned && look && !extra) return null;
  return <p class="hook"><span class="tag">{captioned && look ? 'Remember it' : 'Picture it'}</span> {look && !captioned && <>{look.replace(/([^.!?…])$/, '$1.')} </>}{extra && <Rich text={fact.hook} />}</p>;
}
export const Note = ({ text }: { text: string }) => <aside class="note"><span class="tag">Since the handbook</span> <Rich text={text} /></aside>;
export function Visuals({ fact, pins }: { fact: Fact; pins: Pins }) {
  if (!pins.places.length && !isDated(fact)) return null;
  return <div class="visuals">{pins.places.length > 0 && <FactMap pins={pins} />}{isDated(fact) && <MiniTimeline fact={fact} />}</div>;
}

/** Opens a line-up on top of whatever is going on, so nobody loses their place in a lesson or quiz. */
export function LineupButton({ fact, other }: { fact: Fact; other?: Fact }) {
  const [open, setOpen] = useState(false), set = setOf(fact.id);
  if (!set) return null;
  return <>
    <button type="button" class="btn small lookalikes" aria-haspopup="dialog" onClick={() => setOpen(true)}><Icon name="swap" size={18} /> {other ? 'Compare them' : `Line-up: ${setName(set.id)}`}</button>
    {open && <Dialog title={setName(set.id)} size="wide" close onClose={() => setOpen(false)}><Lineup set={set} compare={other ? [fact.id, other.id] : []} from={fact.id} /></Dialog>}
  </>;
}
export const MixedUp = ({ fact, other }: { fact: Fact; other: Fact }) => <div class="mixed"><p>Mixed up with <b>{other.title}</b>{other.cue && ` (${other.cue})`}?</p><LineupButton fact={fact} other={other} /></div>;

export function FactCard({ fact, level = 2, spot, lineup = true }: { fact: Fact; level?: 2 | 3; spot?: number; lineup?: boolean }) {
  const H = level === 2 ? 'h2' : 'h3', pins = usePins(fact, spot !== undefined && pinsMatter(fact) ? spot : null), picture = usePicture(fact), seen = pins.places.length > 0 || isDated(fact);
  return (
    <article class={`factcard ${factHue(fact)} ${picture ? 'pictured' : seen ? 'has-visuals' : ''}`}>
      {picture ? <figure class="pic"><BigPicture fact={fact} /><figcaption>{picture.look}</figcaption></figure> : <div class="cue"><Emoji e={fact.emoji} /></div>}
      <div class="says">
        <H>{fact.title}</H>
        {fact.cue && <p class="tell">{fact.cue}</p>}
        <p class="text"><FactText fact={fact} pins={pins} /></p>
        <Hook fact={fact} captioned />
        {fact.note && <Note text={fact.note} />}
        {lineup && <LineupButton fact={fact} />}
      </div>
      <Visuals fact={fact} pins={pins} />
    </article>
  );
}
const pinsMatter = (f: Fact) => (f.places?.length ?? 0) > 1;
