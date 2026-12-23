import { useMemo, useState } from 'preact/hooks';
import { content } from '../app-content';
import { GAP, contrastSets, matchUp, setName, whichOne, type Named, type Pair, type WhichOne } from '../lib/mixups';
import { shuffle } from '../lib/random';
import type { Fact } from '../lib/types';
import { Emoji, Icon, Rich, Title, plural, useKeys } from '../ui/bits';
import { Hook, Visuals, factHue } from '../ui/FactView';
import { Frame } from '../ui/Frame';
import { Session } from '../ui/Session';
import { NotFound } from './NotFound';
import { PracticeQuiz } from './Review';

const sets = contrastSets(content);

export function MixUps() {
  return (
    <>
      <a class="backlink" href="#/practise"><Icon name="back" size={20} /> Practise</a>
      <Title sub="Similar things blur together. Seeing them next to each other makes the differences easier to notice.">Mix-ups</Title>
      <ul class="rows cols">{sets.map(x => <li key={x.id}><a href={`#/mix-ups/${x.id}`}><span class="stack">{x.facts.slice(0, 3).map(f => <Emoji key={f.id} e={f.emoji} />)}</span><span class="grow"><b>{setName(x.id)}</b><small>{plural(x.facts.length, 'fact')}</small></span><Icon name="next" /></a></li>)}</ul>
    </>
  );
}

type Round = { kind: 'match'; pairs: Pair[] } | { kind: 'which'; w: WhichOne };
export function MixUpSet({ id }: { id: string }) {
  const set = sets.find(x => x.id === id);
  const [stage, setStage] = useState<'compare' | 'drill' | 'quiz'>('compare');
  const [run, setRun] = useState(0);
  if (!set) return <Frame page="mix-ups"><NotFound /></Frame>;
  const name = setName(id), exit = '#/mix-ups';
  if (stage === 'quiz') return <PracticeQuiz ids={() => shuffle(set.facts).slice(0, 10).map(f => f.id)} title={name} exit={exit} again={set.facts.length > 10} />;
  if (stage === 'drill') return <Drill key={run} facts={set.facts} name={name} exit={exit} onAgain={() => setRun(n => n + 1)} onQuiz={() => setStage('quiz')} />;
  return (
    <Session title={name} exit={exit} scrollKey="compare" wide actions={<><button type="button" class="btn" onClick={() => setStage('quiz')}>Test questions</button><button type="button" class="btn main" onClick={() => setStage('drill')}>Tell them apart</button></>}>
      <Title sub="Look for what each one has that the others do not.">{name}, side by side</Title>
      <ul class="compare">{set.facts.map(f => <li key={f.id} class={factHue(f)}><Emoji e={f.emoji} /><div><h2>{f.title}</h2><p><Rich text={f.text} /></p></div></li>)}</ul>
    </Session>
  );
}

function Drill({ facts, name, exit, onAgain, onQuiz }: { facts: Fact[]; name: string; exit: string; onAgain: () => void; onQuiz: () => void }) {
  const rounds = useMemo<Round[]>(() => {
    const pairs = matchUp(facts), which = shuffle(facts).map(f => whichOne(facts, f)).filter(w => w !== null).slice(0, 6);
    return [...(pairs ? [{ kind: 'match' as const, pairs }] : []), ...which.map(w => ({ kind: 'which' as const, w }))];
  }, []);
  const [at, setAt] = useState(0), [ok, setOk] = useState(false);
  const round = rounds[at], next = () => { setAt(at + 1); setOk(false); };
  useKeys(key => { if (key === 'Enter' && ok) next(); });
  if (!round) return (
    <Session title={name} exit={exit} progress={1} scrollKey="done" actions={<>{rounds.length > 0 && <button type="button" class="btn" onClick={onAgain}>Once more</button>}<button type="button" class="btn main" onClick={onQuiz}>Test questions</button></>}>
      <div class="finish"><Title sub="Now try them as test questions, which also updates your review plan.">{rounds.length ? 'Nicely sorted' : 'These are best learned as test questions'}</Title></div>
    </Session>
  );
  return (
    <Session title={name} exit={exit} progress={at / rounds.length} progressText={`Round ${at + 1} of ${rounds.length}`} scrollKey={at} aside={<span class="count">{at + 1}/{rounds.length}</span>}
      actions={<button type="button" class="btn main" disabled={!ok} onClick={next}>Continue</button>}>
      {round.kind === 'match' ? <Match key={at} pairs={round.pairs} onDone={() => setOk(true)} /> : <Which key={at} w={round.w} onDone={() => setOk(true)} />}
    </Session>
  );
}

const Clue = ({ text }: { text: string }) => <>{text.split(GAP).flatMap((t, i) => (i ? [<span key={i} class="gap" role="img" aria-label="blank" />, t] : [t]))}</>;

function Which({ w, onDone }: { w: WhichOne; onDone: () => void }) {
  const [chosen, setChosen] = useState<Named | null>(null), right = chosen?.fact.id === w.fact.id;
  const choose = (f: Named) => { if (!chosen) { setChosen(f); onDone(); } };
  useKeys(key => { const f = w.options[Number(key) - 1]; if (f) choose(f); });
  return (
    <div class={`quiz ${chosen ? 'revealed' : ''}`}>
      <div><p class="kicker">Which one is this?</p><p class="clue"><Clue text={w.clue} /></p>
        <div class="options">{w.options.map((f, i) => {
          const v = chosen ? (f.fact.id === w.fact.id ? 'right' : f === chosen ? 'wrong' : 'rest') : '';
          return <button key={f.fact.id} type="button" class={`option ${v}`} aria-disabled={!!chosen} onClick={() => choose(f)}><span class="key" aria-hidden="true">{v === 'right' ? <Icon name="tick" size={18} /> : v === 'wrong' ? <Icon name="cross" size={18} /> : i + 1}</span><span class="label">{f.label}</span></button>;
        })}</div></div>
      <div class="feedback-slot" aria-live="polite">{chosen && <section class={`feedback ${right ? 'good' : 'miss'} ${factHue(w.fact)}`}>
        <h3 class="verdict-line"><Icon name={right ? 'tick' : 'cross'} /> {right ? 'That’s right' : `It’s ${w.fact.title}`}</h3>
        {!right && <p><b>{chosen.fact.title}</b> is a different one: <Rich text={chosen.fact.text} /></p>}
        <Hook text={w.fact.hook} /><Visuals fact={w.fact} /></section>}</div>
    </div>
  );
}

function Match({ pairs, onDone }: { pairs: Pair[]; onDone: () => void }) {
  const names = useMemo(() => shuffle(pairs), []);
  const [held, setHeld] = useState<Pair | null>(null), [solved, setSolved] = useState<string[]>([]), [say, setSay] = useState('Choose one from the row above, then what it goes with.');
  const place = (p: Pair) => {
    if (!held || solved.includes(p.fact.id)) return;
    if (held.fact.id !== p.fact.id) return setSay(`Not that one. ${held.label} belongs somewhere else.`);
    const now = [...solved, p.fact.id];
    setSolved(now); setHeld(null);
    setSay(now.length === pairs.length ? 'All matched.' : `Yes, ${p.fact.title}. ${pairs.length - now.length} to go.`);
    if (now.length === pairs.length) onDone();
  };
  return (
    <div class="match">
      <p class="kicker">Match them up</p>
      <div class="names" role="group" aria-label="Names">{names.map(n => <button key={n.fact.id} type="button" class="name" aria-pressed={held === n} disabled={solved.includes(n.fact.id)} onClick={() => setHeld(n)}>{n.label}</button>)}</div>
      <p class="say" role="status">{say}</p>
      <ul>{pairs.map(p => { const done = solved.includes(p.fact.id); return <li key={p.fact.id}><button type="button" class={`clue-card ${done ? 'right' : ''}`} aria-disabled={done || !held} onClick={() => place(p)}>{done && <b><Icon name="tick" size={18} /> {p.fact.title}</b>}<span><Clue text={p.clue} /></span></button></li>; })}</ul>
    </div>
  );
}
