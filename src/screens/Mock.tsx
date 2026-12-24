import { useEffect, useState } from 'preact/hooks';
import { content } from '../app-content';
import { CHAPTERS } from '../lib/content';
import { LEVELS, fitOrder, isRight } from '../lib/learning';
import { MOCK_MINUTES, MOCK_SIZE, finishMock, passMark, seenOptions, startMock } from '../lib/mock';
import type { ActiveMock, State } from '../lib/state';
import type { Level, Question } from '../lib/types';
import { store, useStore } from '../lib/store';
import { Bar, Dialog, Icon, Rich, Title, hue, plural, useKeys } from '../ui/bits';
import { Hook } from '../ui/FactView';
import { Thumb } from '../ui/Picture';
import { QuestionCard, keyChoice } from '../ui/QuestionCard';
import { Session } from '../ui/Session';
import { go } from '../lib/router';
import { NotFound } from './NotFound';

export function MockPage() {
  const s = useStore();
  if (s.active) return <Running m={s.active} />;
  const size = Math.min(MOCK_SIZE, content.facts.size);
  return (
    <div class="mockintro">
      <Title sub="Laid out like the real one, and set a little harder.">Practice test</Title>
      <dl class="terms"><div><dt>Questions</dt><dd>{size}</dd></div><div><dt>Minutes</dt><dd>{MOCK_MINUTES}</dd></div><div><dt>To pass</dt><dd>{passMark(size)}</dd></div></dl>
      <ul class="bullets"><li>Skip, flag and come back to questions as you like.</li><li>Answers are marked at the end, not as you go.</li><li>Where two answers are asked for, both must be right.</li><li>The clock keeps running if you close the page. Your answers are kept.</li></ul>
      <p class="btnrow"><button type="button" class="btn main" onClick={() => store.update(x => (x.active ? x : startMock(content, x)))}>Start the test</button></p>
      <p class="soft">Whatever you miss goes into your review plan.</p>
      <p><a class="textlink" href="#/test-day">The real test day, and booking it</a></p>
      {s.mocks.length > 0 && <><h2>Earlier tests</h2><MockList s={s} /></>}
    </div>
  );
}
export const passed = (m: { score: number; items: unknown[] }) => m.score >= passMark(m.items.length);
export function MockList({ s }: { s: State }) {
  return <ul class="rows">{[...s.mocks].reverse().slice(0, 12).map(m => <li key={m.id}><a href={`#/result/${m.id}`}><span class="grow"><b>{m.score} of {m.items.length}</b><small>{new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} · {plural(Math.max(1, Math.round(m.secs / 60)), 'minute')}</small></span><span class="tag">{passed(m) ? 'Pass' : 'Below the line'}</span><Icon name="next" /></a></li>)}</ul>;
}

function Clock({ deadline }: { deadline: number }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  const left = Math.max(0, Math.ceil((deadline - now) / 1000)), min = Math.floor(left / 60);
  const call = left <= 60 ? 'One minute left' : left <= 300 ? 'Five minutes left' : '';
  return <><span class={`clock ${left <= 300 ? 'low' : ''}`} role="timer" aria-label={`${min} minutes left`}><Icon name="clock" size={18} /> {min}:{String(left % 60).padStart(2, '0')}</span><span class="sr" aria-live="polite">{call}</span></>;
}

function Running({ m }: { m: ActiveMock }) {
  const [grid, setGrid] = useState(false), [ask, setAsk] = useState(false);
  const item = m.items[m.cur]!, q = content.questions.get(item.q), order = q ? fitOrder(q, item.order) : item.order, chosen = item.a.filter(i => order.includes(i));
  const edit = (f: (a: ActiveMock) => ActiveMock) => store.update(s => (s.active?.id === m.id ? { ...s, active: f(s.active) } : s));
  const to = (i: number) => { if (i >= 0 && i < m.items.length) edit(a => ({ ...a, cur: i })); setGrid(false); };
  const choose = (a: number[]) => edit(x => ({ ...x, items: x.items.map((it, i) => (i === m.cur ? { ...it, a, order } : it)) }));
  const flag = () => edit(x => ({ ...x, items: x.items.map((it, i) => (i === m.cur ? { ...it, flag: !it.flag } : it)) }));
  const hand = () => store.update(s => finishMock(content, s, m.id));
  const full = (i: ActiveMock['items'][number]) => i.a.length > 0 && i.a.length === (content.questions.get(i.q)?.answer.length ?? i.a.length);
  const blank = m.items.filter(i => !full(i)).length, flagged = m.items.filter(i => i.flag).length, last = m.cur === m.items.length - 1;
  useKeys(key => {
    if (ask) return;
    if (key === 'Enter' || key === 'ArrowRight' && !(document.activeElement instanceof HTMLInputElement)) return last ? key === 'Enter' && setAsk(true) : to(m.cur + 1);
    if (key === 'ArrowLeft' && !(document.activeElement instanceof HTMLInputElement)) return to(m.cur - 1);
    if (key.toLowerCase() === 'f') return flag();
    const pick = q && keyChoice(q, order, chosen, key);
    if (pick) choose(pick);
  });
  const Navigator = () => <div class="qgrid" role="group" aria-label="Go to question">{m.items.map((it, i) => <button key={i} type="button" class={`${full(it) ? 'answered' : ''} ${it.flag ? 'flagged' : ''}`} aria-current={i === m.cur ? 'step' : undefined} aria-label={`Question ${i + 1}, ${full(it) ? 'answered' : it.a.length ? 'half answered' : 'not answered'}${it.flag ? ', flagged' : ''}`} onClick={() => to(i)}>{i + 1}</button>)}</div>;
  return (
    <Session title="Practice test" wide exit="#/today" exitLabel="Leave. The test stays open" progress={(m.items.length - blank) / m.items.length} progressText={`${m.items.length - blank} of ${m.items.length} answered`} aside={<Clock deadline={m.deadline} />} scrollKey={m.cur}
      actions={<><button type="button" class="btn icononly" aria-label="Previous question" disabled={m.cur === 0} onClick={() => to(m.cur - 1)}><Icon name="back" /></button>
        <button type="button" class="btn gridbtn" aria-expanded={grid} onClick={() => setGrid(!grid)}>{m.cur + 1} of {m.items.length}</button>
        {last ? <button type="button" class="btn main" onClick={() => setAsk(true)}>Hand in</button> : <button type="button" class="btn main" onClick={() => to(m.cur + 1)}>Next</button>}</>}>
      <div class={`mock ${grid ? 'showgrid' : ''}`}>
        <div class="mock-q">
          <div class="mock-head"><p class="kicker">Question {m.cur + 1} of {m.items.length}</p><button type="button" class="btn small flagbtn" aria-pressed={item.flag} onClick={flag}><Icon name="flag" size={18} /> {item.flag ? 'Flagged' : 'Flag'}</button></div>
          {q ? <QuestionCard q={q} order={order} chosen={chosen} onChoose={choose} focusKey={m.cur} /> : <p>This question was removed in an update. It will count as unanswered.</p>}
        </div>
        <aside class="mock-nav"><h2 class="small">Questions</h2><Navigator /><p class="soft">{blank ? `${blank} left to answer` : 'All answered'}{flagged ? `, ${flagged} flagged` : ''}</p><button type="button" class="btn" onClick={() => setAsk(true)}>Hand in</button></aside>
      </div>
      {ask && <Dialog title="Hand in your test?" onClose={() => setAsk(false)}>
        <p>{blank ? `${plural(blank, 'question is', 'questions are')} not answered yet. A guess costs nothing.` : 'Every question has an answer.'}{flagged ? ` You flagged ${flagged}.` : ''}</p>
        <p class="btnrow"><button type="button" class="btn" onClick={() => setAsk(false)}>Keep working</button><button type="button" class="btn main" onClick={hand}>Hand in</button></p></Dialog>}
    </Session>
  );
}

/** The options as they were in the test, with the right ones and the person's own marked. */
const Seen = ({ q, a, order }: { q: Question; a: number[]; order?: number[] }) => (
  <ul class="seen">{seenOptions(q, { q: q.id, a, order }).map(i => { const right = q.answer.includes(i), mine = a.includes(i); return (
    <li key={i} class={right ? 'yes' : mine ? 'no' : ''}>{right ? <Icon name="tick" size={18} /> : mine ? <Icon name="cross" size={18} /> : <i />}<span>{q.options[i]}{(right || mine) && <small>{right ? (mine ? 'Your answer, right' : 'Right answer') : 'Your answer'}</small>}</span></li>); })}</ul>
);

export function Result({ id }: { id: string }) {
  const s = useStore(), m = s.mocks.find(x => x.id === id), [show, setShow] = useState<'missed' | 'right' | 'all'>('missed'), [level, setLevel] = useState<Level | 0>(0);
  if (!m) return <NotFound />;
  const total = m.items.length, need = passMark(total), ok = passed(m);
  const marked = m.items.map((it, n) => ({ ...it, n, question: content.questions.get(it.q) })).flatMap(x => (x.question ? [{ ...x, q: x.question, right: isRight(x.question, x.a) }] : []));
  const missed = marked.filter(x => !x.right), list = marked.filter(x => (show === 'all' || x.right === (show === 'right')) && (!level || x.q.level === level));
  const groups = content.chapters.map(ch => { const of = marked.filter(x => content.topicOf.get(x.q.facts[0]!)?.chapter === ch); return { ch, n: of.length, right: of.filter(x => x.right).length }; }).filter(g => g.n);
  const levels = ([1, 2, 3] as const).map(l => { const of = marked.filter(x => x.q.level === l); return { l, n: of.length, right: of.filter(x => x.right).length }; }).filter(x => x.n);
  return (
    <div class="result">
      <div class={`score ${ok ? 'pass' : ''}`}>
        <Title sub={ok ? `That is a pass: ${need} were needed.` : `${need} were needed, so ${need - m.score} more to find. The list below shows where they are.`}>{m.score} out of {total}</Title>
        <div class="passline" role="img" aria-label={`Score ${m.score}, pass mark ${need}, out of ${total}`}><span style={{ width: `${(m.score / total) * 100}%` }} /><i style={{ left: `${(need / total) * 100}%` }}><b>{need} to pass</b></i></div>
        <p class="soft">Practice tests here are set a little harder than the real one, and your <a href="#/progress">chance of passing</a> allows for that.</p>
        <p class="btnrow">{missed.length > 0 && <button type="button" class="btn main" onClick={() => go(`missed/${m.id}`)}>Practise what I missed</button>}<a class="btn" href="#/today">Back to Today</a></p>
      </div>
      <div class="split">
        <section><h2>By chapter</h2><ul class="breakdown">{groups.map(g => <li key={g.ch} class={hue(g.ch)}><span>{CHAPTERS[g.ch].title}</span><b>{g.right}/{g.n}</b><Bar value={g.right / g.n} label={`${g.right} of ${g.n} right`} /></li>)}</ul>
          {levels.length > 0 && <><h2>By level</h2><ul class="breakdown three">{levels.map(x => <li key={x.l}><span>{LEVELS[x.l]}</span><b>{x.right}/{x.n}</b><Bar value={x.right / x.n} label={`${x.right} of ${x.n} right`} /></li>)}</ul></>}</section>
        <section><h2>Your answers</h2>
          <div class="filters"><div class="seg" role="group" aria-label="Show">{([['missed', 'Missed'], ['right', 'Right'], ['all', 'All']] as const).map(([v, name]) => <button key={v} type="button" aria-pressed={show === v} onClick={() => setShow(v)}>{name}</button>)}</div>
            {levels.length > 0 && <div class="seg" role="group" aria-label="Level">{([0, 1, 2, 3] as const).map(l => <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>{l ? LEVELS[l] : 'Any'}</button>)}</div>}</div>
          <p class="soft" role="status">{list.length ? plural(list.length, 'question') : show === 'missed' && !missed.length ? 'Nothing missed.' : 'None like that in this test.'}</p>
          <ol class="marked">{list.map(x => <li key={x.n} class={x.right ? 'good' : 'miss'}>
            <h3><Icon name={x.right ? 'tick' : 'cross'} size={20} /><span><Rich text={x.q.stem} /></span></h3>
            {!x.a.length && <p class="soft">You left this one blank.</p>}
            <Seen q={x.q} a={x.a} order={x.order} />
            <p class="soft"><Rich text={x.q.explain} /></p>
            {!x.right && content.facts.get(x.q.facts[0]!)?.hook && <div class="hookline"><Thumb fact={content.facts.get(x.q.facts[0]!)!} /><Hook fact={content.facts.get(x.q.facts[0]!)!} /></div>}
          </li>)}</ol></section>
      </div>
    </div>
  );
}
