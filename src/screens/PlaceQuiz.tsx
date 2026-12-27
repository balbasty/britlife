import { useMemo, useState } from 'preact/hooks';
import { content, dated } from '../app-content';
import { mapRound, oneAnswer, spots, type Spot } from '../lib/places';
import { shuffle } from '../lib/random';
import { orderingRound, yearText, type Dated } from '../lib/timeline';
import { useStore } from '../lib/store';
import { Emoji, Icon, Rich, Title, hue, plural, useKeys } from '../ui/bits';
import { Hook, factHue } from '../ui/FactView';
import { Thumb } from '../ui/Picture';
import { Frame } from '../ui/Frame';
import { Session } from '../ui/Session';
import { MapView } from '../ui/UkMap';
import { NotFound } from './NotFound';

const ROUNDS = 8;
const TOO_BIG = /^(england|ireland|ulster|yorkshire|scotland|wales|northern ireland|great britain|united kingdom|uk|.*(channel|sea|country|highlands|midlands).*)$/i;

function End({ title, right, total, onAgain }: { title: string; right: number; total: number; onAgain: () => void }) {
  return <Session title={title} exit="#/practise" progress={1} scrollKey="end" actions={<><button type="button" class="btn" onClick={onAgain}>Again</button><a class="btn main" href="#/practise">Done</a></>}>
    <div class="finish"><Title sub={right === total ? 'A clean sweep.' : 'Each miss showed you where it really belongs, which is the useful part.'}>{right} of {total}</Title></div></Session>;
}

export function MapQuiz() {
  const s = useStore(), all = useMemo(() => oneAnswer(spots(content).mapped).filter(x => !TOO_BIG.test(x.name)), []);
  const [run, setRun] = useState(0);
  const targets = useMemo(() => { // places from lessons already met come first
    const met = (x: Spot) => x.facts.some(f => s.facts[f.id]?.m);
    return shuffle(all).sort((a, b) => Number(met(b)) - Number(met(a))).slice(0, ROUNDS);
  }, [run]);
  const [at, setAt] = useState(0), [right, setRight] = useState(0), [chosen, setChosen] = useState<Spot | null>(null);
  const target = targets[at], pins = useMemo(() => (target ? mapRound(all, target, 4, 135, shuffle) : []), [target]);
  const choose = (p: Spot) => { if (chosen) return; setChosen(p); if (p === target) setRight(right + 1); };
  const next = () => { setAt(at + 1); setChosen(null); };
  useKeys(key => { if (key === 'Enter' && chosen) next(); const p = pins[Number(key) - 1]; if (p) choose(p); });
  if (all.length < 4) return <Frame page="practise"><NotFound /></Frame>;
  if (!target) return <End title="Map quiz" right={right} total={targets.length} onAgain={() => { setAt(0); setRight(0); setRun(run + 1); }} />;
  const f = target.facts[0]!, ok = chosen === target;
  return (
    <Session title="Map quiz" exit="#/practise" wide progress={at / targets.length} progressText={`Place ${at + 1} of ${targets.length}`} aside={<span class="count">{at + 1}/{targets.length}</span>} scrollKey={at}
      actions={<button type="button" class="btn main" disabled={!chosen} onClick={next}>Continue</button>}>
      <div class="mapquiz">
        <div class="mapquiz-ask"><h2 tabIndex={-1}>Where is {target.name}?</h2>
          {!chosen ? <p class="soft">Tap one of the {pins.length} pins, or press its number.</p>
            : <p class={ok ? 'good' : 'miss'} role="status"><b class="verdict-line"><Icon name={ok ? 'tick' : 'cross'} size={20} /> {ok ? 'That’s the spot' : `That was ${chosen.name}`}</b></p>}
        </div>
        <MapView fixed label="Map of the UK">{v => pins.map((p, i) => {
          const state = !chosen ? '' : p === target ? 'right' : p === chosen ? 'wrong' : 'rest';
          return <button key={p.id} type="button" class={`pin ${state}`} style={{ left: `${p.x * v.k + v.x}px`, top: `${p.y * v.k + v.y}px` }} aria-label={chosen ? `Pin ${i + 1}: ${p.name}` : `Pin ${i + 1}`} aria-disabled={!!chosen} onClick={() => choose(p)}>
            <i>{state === 'right' ? <Icon name="tick" size={16} /> : state === 'wrong' ? <Icon name="cross" size={16} /> : i + 1}</i>{(state === 'right' || state === 'wrong') && <span class={`pinname ${p.x > 330 ? 'left' : ''}`}>{p.name.split(/,| \(/)[0]}</span>}</button>;
        })}</MapView>
        {chosen && <section class={`mapquiz-more ${factHue(f)}`}><div class="told"><Thumb fact={f} /><p><Rich text={f.text} /></p></div><Hook fact={f} /></section>}
      </div>
    </Session>
  );
}

const EVENTS = 6;
/** Says what the event was without saying when. */
const hideDates = (t: string) => t.replace(/\b(AD )?(\d{1,2}(st|nd|rd|th)( and |[-–]))?\d{1,2}(st|nd|rd|th)[- ]centur(y|ies)( (BC|AD)\b)?|\bAD \d+|\b\d+ (BC|AD)\b|\b\d{1,2},\d{3}(?= years ago)|(?<![,.£])\b\d{4}s?\b([-–/]\d{2,4})?(?! m\b)/g, '____');
export function TimelineQuiz() {
  const s = useStore(), [run, setRun] = useState(0);
  const round = useMemo(() => { // favour dates already met; fall back to all of them
    const met = dated.filter(f => s.facts[f.id]?.m);
    return orderingRound(met.length >= 12 ? met : dated.filter(f => f.importance >= 2), EVENTS, shuffle);
  }, [run]);
  const [line, setLine] = useState<Dated[]>(() => round.slice(0, 1)), [at, setAt] = useState(1);
  const [last, setLast] = useState<{ ok: boolean; f: Dated } | null>(null), [right, setRight] = useState(0);
  const f = round[at];
  const restart = () => setRun(n => n + 1);
  const [seen, setSeen] = useState(run);
  if (seen !== run) { setSeen(run); setLine(round.slice(0, 1)); setAt(1); setLast(null); setRight(0); }
  const put = (gap: number) => {
    if (!f || last) return;
    const proper = line.filter(x => x.year < f.year).length, ok = gap === proper;
    setLine([...line.slice(0, proper), f, ...line.slice(proper)]);
    setLast({ ok, f });
    if (ok) setRight(right + 1);
  };
  const next = () => { setLast(null); setAt(at + 1); };
  useKeys(key => { if (key === 'Enter' && last) next(); });
  if (round.length < 3) return <Frame page="practise"><NotFound /></Frame>;
  if (!f) return <End title="Timeline quiz" right={right} total={round.length - 1} onAgain={restart} />;
  const gap = (i: number) => {
    const where = i === 0 ? `Before ${line[0]!.title}` : i === line.length ? `After ${line[i - 1]!.title}` : `Between ${line[i - 1]!.title} and ${line[i]!.title}`;
    return <li key={`gap${i}`} class="gapslot"><button type="button" aria-label={where} onClick={() => put(i)}><Icon name="plus" size={20} /> {i === 0 ? 'Earlier' : i === line.length ? 'Later' : 'In here'}</button></li>;
  };
  return (
    <Session title="Timeline quiz" exit="#/practise" progress={(at - 1) / (round.length - 1)} progressText={`Event ${at} of ${round.length - 1}`} aside={<span class="count">{at}/{round.length - 1}</span>} scrollKey={at}
      actions={<button type="button" class="btn main" disabled={!last} onClick={next}>Continue</button>}>
      <div class="orderquiz">
        <div class={`place-this ${factHue(f)}`} role="status">
          {last ? <><h2 class="verdict-line"><Icon name={last.ok ? 'tick' : 'cross'} /> {last.ok ? 'That’s where it goes' : 'It belongs here'}</h2><div class="told"><Thumb fact={f} /><p><b>{f.title}, {yearText(f)}.</b> <Rich text={f.text} /></p></div><Hook fact={f} /></>
            : <><p class="kicker">Where does this belong?</p><h2><Emoji e={f.emoji} /> {f.title}</h2><p><Rich text={hideDates(f.text)} /></p><p class="soft">Tap the gap where it goes.</p></>}
        </div>
        <ol class="line">
          {line.flatMap((x, i) => [...(last ? [] : [gap(i)]), <li key={x.id} class={`placed ${hue(content.topicOf.get(x.id)!.chapter)} ${last?.f === x ? (last.ok ? 'right' : 'wrong') : ''}`}><b>{yearText(x)}</b><span>{x.title}</span></li>])}
          {!last && gap(line.length)}
        </ol>
      </div>
      <p class="sr" aria-live="polite">{plural(line.length, 'event')} on the line</p>
    </Session>
  );
}
