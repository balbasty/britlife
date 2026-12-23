import { content } from '../app-content';
import { isDated } from '../lib/timeline';
import type { Fact } from '../lib/types';
import { Emoji, Rich, hue } from './bits';
import { MiniMap } from './UkMap';
import { MiniTimeline } from './MiniTimeline';

export const factHue = (f: Fact) => hue(content.topicOf.get(f.id)!.chapter);
export const Hook = ({ text }: { text: string }) => <p class="hook"><span class="tag">Picture it</span> <Rich text={text} /></p>;
export const Note = ({ text }: { text: string }) => <aside class="note"><span class="tag">Since the handbook</span> <Rich text={text} /></aside>;
export function Visuals({ fact }: { fact: Fact }) {
  if (!fact.place && !isDated(fact)) return null;
  return <div class="visuals">{fact.place && <MiniMap place={fact.place} />}{isDated(fact) && <MiniTimeline fact={fact} />}</div>;
}

export function FactCard({ fact, level = 2 }: { fact: Fact; level?: 2 | 3 }) {
  const H = level === 2 ? 'h2' : 'h3', seen = fact.place || isDated(fact);
  return (
    <article class={`factcard ${factHue(fact)} ${seen ? 'has-visuals' : ''}`}>
      <div class="cue"><Emoji e={fact.emoji} /></div>
      <div class="says">
        <H>{fact.title}</H>
        <p class="text"><Rich text={fact.text} /></p>
        <Hook text={fact.hook} />
        {fact.note && <Note text={fact.note} />}
      </div>
      <Visuals fact={fact} />
    </article>
  );
}
