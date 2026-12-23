import { useEffect, useRef } from 'preact/hooks';
import type { Question } from '../lib/types';
import { Icon, Rich } from './bits';

export function toggle(q: Question, chosen: number[], i: number): number[] {
  if (q.type !== 'multi') return [i];
  if (chosen.includes(i)) return chosen.filter(x => x !== i);
  return [...chosen, i].slice(-q.answer.length); // a third tap replaces the first, so changing your mind takes one tap
}
/** Number keys follow the order shown on screen. Returns null when the key is not an option. */
export function keyChoice(q: Question, order: number[], chosen: number[], key: string): number[] | null {
  const i = /^[1-9]$/.test(key) ? order[Number(key) - 1] : undefined;
  return i === undefined ? null : toggle(q, chosen, i);
}

interface Props { q: Question; order: number[]; chosen: number[]; revealed?: boolean; onChoose: (a: number[]) => void; focusKey: string | number; quiet?: boolean }
export function QuestionCard({ q, order, chosen, revealed = false, onChoose, focusKey, quiet }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (!quiet) heading.current?.focus({ preventScroll: true }); }, [focusKey]);
  return (
    <section class="question">
      <h2 id="stem" ref={heading} tabIndex={-1}><Rich text={q.stem} /></h2>
      {q.type === 'multi' && !revealed && <p class="howmany" aria-live="polite">Choose two. {chosen.length} of 2 chosen.</p>}
      <div class={`options ${q.type === 'tf' ? 'two' : ''}`} role={q.type === 'multi' ? 'group' : 'radiogroup'} aria-labelledby="stem">
        {order.map((i, n) => {
          const on = chosen.includes(i), right = q.answer.includes(i);
          const verdict = revealed ? (right ? 'right' : on ? 'wrong' : 'rest') : '';
          return (
            <label key={`${focusKey}-${i}`} class={`option ${on ? 'on' : ''} ${verdict}`}>
              <input type={q.type === 'multi' ? 'checkbox' : 'radio'} name={`q-${focusKey}`} checked={on} disabled={revealed} onChange={() => onChoose(toggle(q, chosen, i))} />
              <span class="key" aria-hidden="true">{verdict === 'right' ? <Icon name="tick" size={18} /> : verdict === 'wrong' ? <Icon name="cross" size={18} /> : n + 1}</span>
              <span class="label">{q.options[i]}</span>
              {verdict === 'right' && <span class="verdict">{on ? 'Your answer, right' : 'Right answer'}</span>}
              {verdict === 'wrong' && <span class="verdict">Your answer</span>}
            </label>
          );
        })}
      </div>
    </section>
  );
}
