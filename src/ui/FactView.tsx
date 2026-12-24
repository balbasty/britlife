import { useState } from 'preact/hooks';
import { content, setOf } from '../app-content';
import { setName } from '../lib/mixups';
import { isDated } from '../lib/timeline';
import type { Fact } from '../lib/types';
import { Dialog, Emoji, Icon, Rich, hue } from './bits';
import { FactMap, FactText, usePins, type Pins } from './FactMap';
import { Lineup } from './Lineup';
import { MiniTimeline } from './MiniTimeline';
import { BigPicture, usePicture } from './Picture';

export const factHue = (f: Fact) => hue(content.topicOf.get(f.id)!.chapter);
/** A tip for remembering, for the few facts that have a really good one. */
export const Hook = ({ fact }: { fact: Fact }) => (fact.hook ? <p class="hook"><span class="tag">Remember it</span> <Rich text={fact.hook} /></p> : null);
/** Where the world has moved on from the handbook. Folded away: it is not what the test asks. */
export const Note = ({ text }: { text: string }) => <details class="note"><summary>What’s changed since the handbook</summary><p><Rich text={text} /></p></details>;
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
      {picture ? <div class="pic"><BigPicture fact={fact} /></div> : <div class="cue"><Emoji e={fact.emoji} /></div>}
      <div class="says">
        <H>{fact.title}</H>
        <p class="text"><FactText fact={fact} pins={pins} /></p>
        <Hook fact={fact} />
        {fact.note && <Note text={fact.note} />}
        {lineup && <LineupButton fact={fact} />}
      </div>
      <Visuals fact={fact} pins={pins} />
    </article>
  );
}
const pinsMatter = (f: Fact) => (f.places?.length ?? 0) > 1;
