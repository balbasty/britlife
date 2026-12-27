import { useEffect, useRef, useState } from 'preact/hooks';
import { factFor } from '../lib/drill';
import { firstSentence, type PictureQ } from '../lib/pictures';
import type { Fact, MixItem } from '../lib/types';
import { Icon, Rich, calm, useKeys } from './bits';
import { LineupButton, factHue } from './FactView';
import { Clue, Thumb } from './Picture';

/** "Which castle?" with a picture, or "Which picture goes with X?". One tap answers; the explanation follows. */
export function PictureQuestion({ p, onDone, clueFor }: { p: PictureQ; onDone: (chosen: MixItem) => void; clueFor?: (i: MixItem) => string }) {
  const { chosen, choose, heading, feedback } = useChoice(p.options, onDone);
  return (
    <div class={`quiz ${chosen ? 'revealed' : ''}`}>
      <div class="question picture-q">
        <p class="kicker">Picture round, just for practice</p>
        <h2 ref={heading} tabIndex={-1}>{p.ask === 'name' ? p.group.ask : `Which picture goes with ${p.item.label.replace(/^The /, 'the ')}?`}</h2>
        {p.ask === 'name' && <Clue fact={p.item.fact} />}
        <Options options={p.options} right={p.item} chosen={chosen} choose={choose} gallery={p.ask === 'picture'} />
      </div>
      <div class="feedback-slot" ref={feedback} aria-live="polite">{chosen && <Told item={p.item} chosen={chosen} clueFor={clueFor} />}</div>
    </div>
  );
}

/** One tap or number key settles it. The question takes focus at the start, and the explanation is brought into view. */
export function useChoice(options: MixItem[], onDone: (chosen: MixItem) => void) {
  const [chosen, setChosen] = useState<MixItem | null>(null), heading = useRef<HTMLHeadingElement>(null), feedback = useRef<HTMLDivElement>(null);
  const choose = (i: MixItem) => { if (!chosen) { setChosen(i); onDone(i); } };
  useKeys(key => { const i = options[Number(key) - 1]; if (i) choose(i); });
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (chosen) feedback.current?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }, [chosen]);
  return { chosen, choose, heading, feedback };
}
export function Options({ options, right, chosen, choose, gallery }: { options: MixItem[]; right: MixItem; chosen: MixItem | null; choose: (i: MixItem) => void; gallery?: boolean }) {
  return <div class={`options ${gallery ? 'gallery' : ''}`}>{options.map((o, i) => {
    const v = chosen ? (o === right ? 'right' : o === chosen ? 'wrong' : 'rest') : '';
    return <button key={o.label} type="button" class={`option ${v}`} aria-disabled={!!chosen} onClick={() => choose(o)}>
      {gallery && <Clue fact={o.fact} />}
      <span class="key" aria-hidden="true">{v === 'right' ? <Icon name="tick" size={18} /> : v === 'wrong' ? <Icon name="cross" size={18} /> : i + 1}</span>
      {(!gallery || chosen) && <span class="label">{o.label}</span>}{v === 'right' && <span class="sr">, right answer</span>}{v === 'wrong' && <span class="sr">, your answer</span>}</button>;
  })}</div>;
}

export const Card = ({ fact }: { fact: Fact }) => <div class="recap"><Thumb fact={fact} /><div><h4>{fact.title}</h4><p><Rich text={fact.text} /></p></div></div>;
/** The answer in a line or two and, after a miss, what the chosen one is known for. A clue is repeated beside its answer, above the card that explains it; without one it was about a picture. */
export function Told({ item, chosen, clue, clueFor = i => i.clues[0]! }: { item: MixItem; chosen: MixItem; clue?: string; clueFor?: (i: MixItem) => string }) {
  const { fact } = item, right = chosen === item, [other] = useState(() => clueFor(chosen));
  return <section class={`feedback ${right ? 'good' : 'miss'} ${factHue(fact)}`}>
    <h3 class="verdict-line"><Icon name={right ? 'tick' : 'cross'} /> {right ? 'That’s right' : `It’s ${item.label.replace(/^The /, 'the ')}`}</h3>
    {clue ? <><p class="asked"><b>{item.label}</b>: {clue}</p><Card fact={factFor(item, clue)} /></>
      : <div class="recap"><Thumb fact={fact} /><div><p><Rich text={firstSentence(fact.text)} /></p><p class="soft">{fact.image?.look}</p></div></div>}
    {!right && <div class="mixed"><Thumb fact={chosen.fact} /><p>You chose <b>{chosen.label.replace(/^The /, 'the ')}</b>. {other}</p>{chosen.fact !== fact && <LineupButton fact={fact} other={chosen.fact} />}</div>}
  </section>;
}
