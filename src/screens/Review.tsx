import { useState } from 'preact/hooks';
import { content, setOf } from '../app-content';
import { LEVELS, dueFacts, interleave, makeItem, nextDue, practiceFacts, type Item } from '../lib/learning';
import { withPictures } from '../lib/pictures';
import { missedFacts } from '../lib/mock';
import { store, useStore } from '../lib/store';
import type { Level } from '../lib/types';
import { Rich, Title, plural } from '../ui/bits';
import { Thumb } from '../ui/Picture';
import { Quiz, type Outcome } from '../ui/Quiz';
import { Frame } from '../ui/Frame';
import { Session } from '../ui/Session';

const topicOf = (id: string) => content.topicOf.get(id)!;
const items = (ids: string[], level?: Level): Item[] => ids.map(id => makeItem(content, store.state, id, undefined, Math.random, level));

function Done({ outcome, exit, more }: { outcome: Outcome[]; exit: string; more: { label: string; act: () => void } | null }) {
  const missed = outcome.filter(o => !o.first).map(o => content.facts.get(o.factId)!), right = outcome.length - missed.length;
  return (
    <Session title="Finished" exit={exit} progress={1} scrollKey="done" actions={<>{more && <button type="button" class="btn" onClick={more.act}>{more.label}</button>}<a class="btn main" href={exit}>Done</a></>}>
      <div class="finish">
        <Title sub={missed.length ? 'You got every one in the end. The ones below will come back sooner than the rest.' : 'Every one first time. They will come back after a longer gap.'}>{right} of {outcome.length} first time</Title>
        {missed.length > 0 && <><h2 class="small">Worth another look</h2><ul class="plainfacts">{missed.map(f => <li key={f.id}><Thumb fact={f} /><span><b>{f.title}</b><small><Rich text={f.text} /></small></span></li>)}</ul></>}
      </div>
    </Session>
  );
}

export function Review() {
  const s = useStore();
  const draw = () => items(interleave(dueFacts(content, store.state).slice(0, store.state.settings.session), f => topicOf(f.id).id).map(f => f.id));
  const [run, setRun] = useState(() => ({ n: 0, items: withPictures(draw(), id => setOf(id)?.facts) }));
  const [outcome, setOutcome] = useState<Outcome[] | null>(null);
  if (outcome) {
    const left = dueFacts(content, s).length;
    return <Done outcome={outcome} exit="#/today" more={left ? { label: `Review ${Math.min(left, s.settings.session)} more`, act: () => { setRun({ n: run.n + 1, items: withPictures(draw(), id => setOf(id)?.facts) }); setOutcome(null); } } : null} />;
  }
  if (!run.items.length) {
    const later = nextDue(content, s);
    return <Frame page="today"><Title sub={later ? `The next facts come back ${new Date(later).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}. Leaving a gap is part of the method.` : 'Finish a lesson and its facts will turn up here over the following days.'}>Nothing to review yet</Title>
      <p class="btnrow"><a class="btn main" href="#/learn">Learn something new</a><a class="btn" href="#/practise">Practise anyway</a></p></Frame>;
  }
  return <Quiz key={run.n} title="Review" items={run.items} source="review" confidence exit="#/today" onDone={setOutcome} />;
}

/** Mixed quiz on chosen themes ("a+b"), one contrast set, or what a mock test showed up. The level, if one was asked for, is not mentioned while the questions are. */
export function PracticeQuiz({ ids, title, exit, again, level }: { ids: () => string[]; title: string; exit: string; again: boolean; level?: Level }) {
  const [run, setRun] = useState(() => ({ n: 0, items: items(ids(), level) }));
  const [outcome, setOutcome] = useState<Outcome[] | null>(null);
  if (!run.items.length) return <Frame page="practise"><Title sub={level ? `There are no ${LEVELS[level].toLowerCase()} questions there. Try another level or theme.` : 'There are no questions for that yet.'}>Nothing to practise here</Title><p><a class="btn main" href={exit}>Back</a></p></Frame>;
  if (outcome) return <Done outcome={outcome} exit={exit} more={again ? { label: `Another ${plural(run.items.length, 'question')}`, act: () => { setRun({ n: run.n + 1, items: items(ids(), level) }); setOutcome(null); } } : null} />;
  return <Quiz key={run.n} title={title} items={run.items} source="practice" confidence exit={exit} onDone={setOutcome} />;
}
export const themeQuiz = (topicIds: string[], level?: Level) => () => practiceFacts(content, store.state, topicIds, store.state.settings.session, Date.now(), Math.random, level);
export const missedQuiz = (mockId: string) => () => { const m = store.state.mocks.find(x => x.id === mockId); return m ? interleave(missedFacts(content, m), id => topicOf(id).id) : []; };
