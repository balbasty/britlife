import { useMemo, useRef, useState } from 'preact/hooks';
import { mixGroups, sets } from '../app-content';
import { clueFor, comeBack, planRun, type Asked, type Round } from '../lib/drill';
import { setName } from '../lib/mixups';
import { shuffle } from '../lib/random';
import type { MixGroup, MixItem } from '../lib/types';
import { Icon, Title, useKeys } from '../ui/bits';
import { Frame } from '../ui/Frame';
import { Lineup } from '../ui/Lineup';
import { LineupList } from '../ui/LineupList';
import { Options, PictureQuestion, Told, useChoice } from '../ui/PictureQuestion';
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
      <div class="feedback-slot" ref={feedback} aria-live="polite">{chosen && <Told item={w.item} chosen={chosen} clueFor={clueFor} />}</div>
    </div>
  );
}

function Match({ pairs, onDone }: { pairs: Asked[]; onDone: (missed: MixItem[]) => void }) {
  const names = useMemo(() => shuffle(pairs), []), missed = useRef(new Set<MixItem>());
  const [held, setHeld] = useState<Asked | null>(null), [solved, setSolved] = useState<Asked[]>([]), [say, setSay] = useState('Choose one from the row above, then what it goes with.');
  const place = (p: Asked) => {
    if (!held || solved.includes(p)) return;
    if (held !== p) { missed.current.add(held.item); return setSay(`Not that one. ${held.item.label} belongs somewhere else.`); }
    const now = [...solved, p];
    setSolved(now); setHeld(null);
    setSay(now.length === pairs.length ? 'All matched.' : `Yes, ${p.item.label}. ${pairs.length - now.length} to go.`);
    if (now.length === pairs.length) onDone([...missed.current]);
  };
  return (
    <div class="match">
      <p class="kicker">Match them up</p>
      <div class="names" role="group" aria-label="Names">{names.map(n => <button key={n.item.label} type="button" class="name" aria-pressed={held === n} disabled={solved.includes(n)} onClick={() => setHeld(n)}>{n.item.label}</button>)}</div>
      <p class="say" role="status">{say}</p>
      <ul>{pairs.map(p => { const done = solved.includes(p); return <li key={p.item.label}><button type="button" class={`clue-card ${done ? 'right' : ''}`} aria-disabled={done || !held} onClick={() => place(p)}>{done && <b><Icon name="tick" size={18} /> {p.item.label}</b>}<span>{p.clue}</span></button></li>; })}</ul>
    </div>
  );
}
