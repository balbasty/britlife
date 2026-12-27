import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { mixGroups, sets } from '../app-content';
import { clueFor, comeBack, factFor, planRun, type Asked, type Round } from '../lib/drill';
import { setName } from '../lib/mixups';
import { shuffle } from '../lib/random';
import type { MixGroup, MixItem } from '../lib/types';
import { Icon, Title, calm, useKeys } from '../ui/bits';
import { factHue } from '../ui/FactView';
import { Frame } from '../ui/Frame';
import { Lineup } from '../ui/Lineup';
import { LineupList } from '../ui/LineupList';
import { Card, Options, PictureQuestion, Told, useChoice } from '../ui/PictureQuestion';
import { Session } from '../ui/Session';
import { NotFound } from './NotFound';
import { PracticeQuiz } from './Review';

export function MixUps() {
  return (
    <>
      <a class="backlink" href="#/practise"><Icon name="back" size={20} /> Practise</a>
      <Title sub="Similar things blur together. Open a line-up to see them side by side, then practise telling them apart.">Mix-ups</Title>
      <LineupList base="mix-ups" />
    </>
  );
}

/** From Explore, where the line-up has just been looked at, it starts with the drill and leads back there. */
export function MixUpSet({ id, drill = false }: { id: string; drill?: boolean }) {
  const set = sets.find(x => x.id === id), groups = mixGroups.get(id);
  const [stage, setStage] = useState<'compare' | 'drill' | 'quiz'>(drill && groups ? 'drill' : 'compare');
  const [run, setRun] = useState(0);
  if (!set) return <Frame page="mix-ups"><NotFound /></Frame>;
  const name = setName(id), exit = drill ? `#/explore/line-ups/${id}` : '#/mix-ups';
  if (stage === 'quiz') return <PracticeQuiz ids={() => shuffle(set.facts).slice(0, 10).map(f => f.id)} title={name} exit={exit} again={set.facts.length > 10} />;
  if (stage === 'drill' && groups) return <Drill key={run} groups={groups} name={name} exit={exit} onAgain={() => setRun(n => n + 1)} onQuiz={() => setStage('quiz')} />;
  return (
    <Session title={name} exit={exit} scrollKey="compare" wide actions={<><button type="button" class={`btn ${groups ? '' : 'main'}`} onClick={() => setStage('quiz')}>Test questions</button>{groups && <button type="button" class="btn main" onClick={() => setStage('drill')}>Tell them apart</button>}</>}>
      <Title sub="Look for what each one has that the others do not.">{name}, side by side</Title>
      <Lineup set={set} />
    </Session>
  );
}

function Drill({ groups, name, exit, onAgain, onQuiz }: { groups: MixGroup[]; name: string; exit: string; onAgain: () => void; onQuiz: () => void }) {
  const [rounds, setRounds] = useState(() => planRun(groups)), told = useRef<string[]>([]);
  const [at, setAt] = useState(0), [ok, setOk] = useState(false);
  const round = rounds[at], next = () => { setAt(at + 1); setOk(false); };
  const done = (missed: MixItem[]) => { setRounds(missed.reduce((rs, m) => comeBack(rs, at, groups, m, told.current), rounds)); setOk(true); };
  const explain = (i: MixItem) => { const clue = clueFor(i, rounds, at, told.current); told.current.push(clue); return clue; };
  useKeys(key => { if (key === 'Enter' && ok) next(); });
  if (!round) return (
    <Session title={name} exit={exit} progress={1} scrollKey="done" actions={<><button type="button" class="btn" onClick={onAgain}>Once more</button><button type="button" class="btn main" onClick={onQuiz}>Test questions</button></>}>
      <div class="finish"><Title sub="Now try them as test questions, which also updates your review plan.">Nicely sorted</Title></div>
    </Session>
  );
  return (
    <Session title={name} exit={exit} progress={at / rounds.length} progressText={`Round ${at + 1} of ${rounds.length}`} scrollKey={at} aside={<span class="count">{at + 1}/{rounds.length}</span>}
      actions={<button type="button" class="btn main" disabled={!ok} onClick={next}>Continue</button>}>
      {round.kind === 'match' ? <Match key={at} pairs={round.pairs} onDone={done} />
        : round.kind === 'picture' ? <PictureQuestion key={at} p={round.p} clueFor={explain} onDone={i => done(i === round.p.item ? [] : [round.p.item])} />
        : <Which key={at} w={round} clueFor={explain} onDone={i => done(i === round.item ? [] : [round.item])} />}
    </Session>
  );
}

function Which({ w, onDone, clueFor }: { w: Extract<Round, { kind: 'which' }>; onDone: (chosen: MixItem) => void; clueFor: (i: MixItem) => string }) {
  const { chosen, choose, heading, feedback } = useChoice(w.options, onDone);
  return (
    <div class={`quiz ${chosen ? 'revealed' : ''}`}>
      <div class="question which-q"><h2 ref={heading} tabIndex={-1} aria-describedby="clue">{w.group.ask}</h2><p class="clue" id="clue">{w.clue}</p>
        <Options options={w.options} right={w.item} chosen={chosen} choose={choose} /></div>
      <div class="feedback-slot" ref={feedback} aria-live="polite">{chosen && <Told item={w.item} chosen={chosen} clue={w.clue} clueFor={clueFor} />}</div>
    </div>
  );
}

/** Every try is judged and explained on the spot: in the clue that was tapped, and in the line that stays in view with the names. */
function Match({ pairs, onDone }: { pairs: Asked[]; onDone: (missed: MixItem[]) => void }) {
  const names = useMemo(() => shuffle(pairs), []), missed = useRef(new Set<MixItem>()), list = useRef<HTMLUListElement>(null);
  const [held, setHeld] = useState<Asked | null>(null), [solved, setSolved] = useState<Asked[]>([]), [tried, setTried] = useState<{ p: Asked; held: Asked } | null>(null), [hint, setHint] = useState('Choose one from the row above, then what it goes with.');
  const left = pairs.length - solved.length, ok = tried?.p === tried?.held, low = (i: MixItem) => i.label.replace(/^The /, 'the ');
  const hold = (n: Asked) => { setHeld(n); setTried(null); setHint(`Now choose what ${low(n.item)} goes with.`); };
  const place = (p: Asked) => {
    if (solved.includes(p)) return;
    if (!held) { setTried(null); return setHint('First choose one from the row above.'); }
    setTried({ p, held });
    if (held !== p) return void missed.current.add(held.item);
    setSolved([...solved, p]); setHeld(null);
    if (left === 1) onDone([...missed.current]);
  };
  useEffect(() => { if (tried) list.current?.children[pairs.indexOf(tried.p)]?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }, [tried]);
  return (
    <div class="match">
      <p class="kicker">Match them up</p>
      <div class="match-top">
        <div class="names" role="group" aria-label="Names">{names.map(n => !solved.includes(n) && <button key={n.item.label} type="button" class="name" aria-pressed={held === n} onClick={() => hold(n)}>{n.item.label}</button>)}</div>
        <div role="status">{!tried ? <p class="say">{hint}</p>
          : ok ? <p class="say verdict-line good"><Icon name="tick" /><span>That’s right. {left ? `${left} to go.` : 'All matched.'}<span class="sr"> {tried.p.item.label}: {tried.p.clue} {factFor(tried.p.item, tried.p.clue).text.replaceAll('**', '')}</span></span></p>
          : <p class="say verdict-line bad"><Icon name="cross" /><span>Not {low(tried.held.item)}<span class="sr">: {tried.p.clue} That goes with another one.</span></span></p>}</div>
      </div>
      <ul ref={list}>{pairs.map(p => { const done = solved.includes(p), wrong = tried?.p === p && !ok, fact = factFor(p.item, p.clue); return <li key={p.item.label} class={factHue(fact)}>
        <button type="button" class={`clue-card ${done ? 'right' : wrong ? 'wrong' : ''}`} aria-disabled={done || !held} onClick={() => place(p)}>{done && <b><Icon name="tick" size={18} /> {p.item.label}</b>}<span>{p.clue}</span>{wrong && <b><Icon name="cross" size={18} /> This goes with another one, not {low(tried.held.item)}.</b>}</button>
        {done && <Card fact={fact} />}</li>; })}</ul>
    </div>
  );
}
