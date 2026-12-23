import { useEffect, useRef, useState } from 'preact/hooks';
import type { PictureQ } from '../lib/pictures';
import type { Fact } from '../lib/types';
import { Icon, calm, useKeys } from './bits';
import { FactText, usePins } from './FactMap';
import { Hook, MixedUp, Visuals, factHue } from './FactView';
import { Clue, Thumb } from './Picture';

/** "Which one is this?" or "Which picture shows X?". One tap answers; the explanation follows. */
export function PictureQuestion({ p, onDone }: { p: PictureQ; onDone: () => void }) {
  const [chosen, setChosen] = useState<Fact | null>(null), heading = useRef<HTMLHeadingElement>(null), feedback = useRef<HTMLDivElement>(null);
  const choose = (f: Fact) => { if (!chosen) { setChosen(f); onDone(); } };
  useKeys(key => { const f = p.options[Number(key) - 1]; if (f) choose(f); });
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (chosen) feedback.current?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }, [chosen]);
  const right = chosen?.id === p.fact.id;
  return (
    <div class={`quiz ${chosen ? 'revealed' : ''}`}>
      <div class="question picture-q">
        <p class="kicker">Picture round, just for practice</p>
        <h2 ref={heading} tabIndex={-1}>{p.ask === 'name' ? 'Which one is this?' : `Which picture shows ${p.fact.title}?`}</h2>
        {p.ask === 'name' && <Clue fact={p.fact} />}
        <div class={`options ${p.ask === 'picture' ? 'gallery' : ''}`}>{p.options.map((f, i) => {
          const v = chosen ? (f.id === p.fact.id ? 'right' : f === chosen ? 'wrong' : 'rest') : '';
          return <button key={f.id} type="button" class={`option ${v}`} aria-disabled={!!chosen} onClick={() => choose(f)}>
            {p.ask === 'picture' && <Clue fact={f} />}
            <span class="key" aria-hidden="true">{v === 'right' ? <Icon name="tick" size={18} /> : v === 'wrong' ? <Icon name="cross" size={18} /> : i + 1}</span>
            {(p.ask === 'name' || chosen) && <span class="label">{f.title}</span>}{v === 'right' && <span class="sr">, right answer</span>}{v === 'wrong' && <span class="sr">, your answer</span>}</button>;
        })}</div>
      </div>
      <div class="feedback-slot" ref={feedback} aria-live="polite">{chosen && <Told fact={p.fact} right={right} chosen={chosen} />}</div>
    </div>
  );
}

/** Verdict and explanation, shared with the "Which one is this?" text round. */
export function Told({ fact, right, chosen }: { fact: Fact; right: boolean; chosen: Fact }) {
  const pins = usePins(fact);
  return <section class={`feedback ${right ? 'good' : 'miss'} ${factHue(fact)}`}>
    <h3 class="verdict-line"><Icon name={right ? 'tick' : 'cross'} /> {right ? 'That’s right' : `It’s ${fact.title}`}</h3>
    <div class="recap"><Thumb fact={fact} /><div><h4>{fact.title}</h4>{fact.cue && <p class="tell">{fact.cue}</p>}<p><FactText fact={fact} pins={pins} /></p></div></div>
    <Hook fact={fact} />
    {!right && <MixedUp fact={fact} other={chosen} />}
    <Visuals fact={fact} pins={pins} />
  </section>;
}
