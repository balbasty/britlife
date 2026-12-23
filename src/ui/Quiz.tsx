import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { content } from '../app-content';
import { applyAnswer, isRight, makeItem, type Confidence, type Item, type Source } from '../lib/learning';
import { store } from '../lib/store';
import { nudge } from '../lib/sync';
import type { Fact } from '../lib/types';
import { Emoji, Icon, Rich, calm, useKeys } from './bits';
import { Hook, Note, Visuals, factHue } from './FactView';
import { QuestionCard, keyChoice } from './QuestionCard';
import { Session } from './Session';

export interface Outcome { factId: string; first: boolean }

/** What to take away from a question: verdict, reason, and the fact with its picture, place and date. */
export function Feedback({ q, fact, correct, again }: { q: Item['q']; fact: Fact; correct: boolean; again?: boolean }) {
  return (
    <section class={`feedback ${correct ? 'good' : 'miss'} ${factHue(fact)}`}>
      <h3 class="verdict-line"><Icon name={correct ? 'tick' : 'cross'} /> {correct ? 'That’s right' : 'Not this time'}</h3>
      {!correct && <p><span class="tag">Answer</span> <b>{q.answer.map(i => q.options[i]).join(' and ')}</b></p>}
      <p><Rich text={q.explain} /></p>
      {!correct && again && <p class="soft">This one will come back shortly so you can have another go.</p>}
      <div class="recap">
        <Emoji e={fact.emoji} />
        <div><h4>{fact.title}</h4><p><Rich text={fact.text} /></p></div>
      </div>
      <Hook text={fact.hook} />
      {fact.note && <Note text={fact.note} />}
      <Visuals fact={fact} />
    </section>
  );
}

/**
 * Runs a set of questions. Feedback follows every answer, nothing moves on by itself, and a miss returns a few
 * questions later (worded differently when it can be) until it has been answered correctly once.
 */
export function Quiz({ title, items, source, confidence, exit, onDone }: { title: string; items: Item[]; source: Source; confidence: boolean; exit: string; onDone: (r: Outcome[]) => void }) {
  const [queue, setQueue] = useState(items);
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<number[]>([]);
  const [sure, setSure] = useState<Confidence>(null);
  const [revealed, setRevealed] = useState(false);
  const results = useRef(new Map<string, boolean>());
  const next = useRef<HTMLButtonElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const item = queue[0]!, { q } = item, fact = content.facts.get(item.factId)!;
  const correct = isRight(q, chosen), ready = chosen.length === q.answer.length;
  const retry = results.current.has(item.factId) && !revealed;

  const check = () => {
    if (!ready || revealed) return;
    const first = !results.current.has(item.factId);
    if (first) results.current.set(item.factId, correct);
    store.update(s => applyAnswer(s, { question: q, correct, confidence: sure, source: first ? source : 'retry', factId: item.factId }));
    setRevealed(true);
  };
  const advance = () => {
    const rest = queue.slice(1);
    if (!correct) rest.splice(Math.min(3, rest.length), 0, makeItem(content, store.state, item.factId, q.id));
    if (!rest.length) { nudge(); return onDone([...results.current].map(([factId, first]) => ({ factId, first }))); }
    setQueue(rest); setStep(n => n + 1); setChosen([]); setSure(null); setRevealed(false);
  };
  // Pointer taps on Guess/Sure hand focus to Check, so Enter then submits instead of un-tapping.
  useEffect(() => {
    if (!revealed) return;
    next.current?.focus({ preventScroll: true });
    feedback.current?.scrollIntoView({ block: feedback.current.offsetHeight > innerHeight * 0.5 ? 'start' : 'nearest', behavior: calm() ? 'auto' : 'smooth' });
  }, [revealed]);
  useKeys(key => {
    if (key === 'Enter') return revealed ? advance() : check();
    if (revealed) return;
    const pick = keyChoice(q, item.order, chosen, key);
    if (pick) setChosen(pick);
    else if (confidence && key.toLowerCase() === 'g') setSure(c => (c === 'guess' ? null : 'guess'));
    else if (confidence && key.toLowerCase() === 's') setSure(c => (c === 'sure' ? null : 'sure'));
  });
  const done = items.length - new Set(queue.map(i => i.factId)).size + (revealed && correct ? 1 : 0);

  let actions: ComponentChildren;
  if (revealed) actions = <button key="next" ref={next} type="button" class="btn main" onClick={advance}>{queue.length === 1 && correct ? 'Finish' : 'Continue'}</button>;
  else actions = <>
    {confidence && <div class="sure" role="group" aria-label="How sure are you? Optional">
      {(['guess', 'sure'] as const).map(c => <button key={c} type="button" aria-pressed={sure === c} onClick={e => { setSure(sure === c ? null : c); if (e.detail > 0) next.current?.focus({ preventScroll: true }); }}>{c === 'guess' ? 'Guess' : 'Sure'}</button>)}
    </div>}
    <button key="check" ref={next} type="button" class="btn main" disabled={!ready} onClick={check}>Check</button>
  </>;
  return (
    <Session title={title} exit={exit} progress={done / items.length} progressText={`${done} of ${items.length} done`} aside={<span class="count" aria-hidden="true">{done}/{items.length}</span>} actions={actions} scrollKey={step}>
      <div class={`quiz ${revealed ? 'revealed' : ''}`}>
        <div>
          {retry && <p class="retry"><Icon name="swap" size={18} /> Another go at this one</p>}
          <QuestionCard q={q} order={item.order} chosen={chosen} revealed={revealed} onChoose={setChosen} focusKey={step} />
          {!revealed && <p class="keys" aria-hidden="true">Keys: <kbd>1</kbd>–<kbd>{item.order.length}</kbd> to choose, {confidence && <><kbd>G</kbd> guess, <kbd>S</kbd> sure, </>}<kbd>Enter</kbd> to check</p>}
        </div>
        <div ref={feedback} class="feedback-slot">{revealed && <Feedback q={q} fact={fact} correct={correct} again />}</div>
      </div>
      <p class="sr" aria-live="assertive">{revealed ? `${correct ? 'That’s right.' : `Not this time. The answer is ${q.answer.map(i => q.options[i]).join(' and ')}.`} ${q.explain}` : ''}</p>
    </Session>
  );
}
