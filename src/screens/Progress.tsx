import { content } from '../app-content';
import { CHAPTERS } from '../lib/content';
import { mastery } from '../lib/learning';
import { passMark } from '../lib/mock';
import { readiness, readinessLabel } from '../lib/readiness';
import { dayKey, type State } from '../lib/state';
import { useStore } from '../lib/store';
import { Bar, Title, hue, plural } from '../ui/bits';
import { MockList } from './Mock';

export function Progress() {
  const s = useStore(), r = readiness(content, s), ms = mastery(content, s);
  return (
    <div class="progress">
      <Title>Progress</Title>
      <section class="ready">
        <div><h2 class="small">Chance of passing if you sat it today</h2>
          <p class="big">{r.enough ? readinessLabel(r.pass) : 'Not enough data yet'}</p></div>
        <div><p>{r.enough ? `An estimate, not a promise. It expects about ${Math.round(r.expected)} right out of ${r.total}, from how you answer, how hard the questions were, and how well each fact should be holding up in your memory. Practice tests here are set a little harder than the real one, and this allows for that.` : 'This appears once you have sat a practice test, or met 40 facts and answered 60 questions. Until then any number would be a guess.'}</p>
          <p class="soft">You have met {Math.round(r.coverage * 100)}% of the facts and answered {plural(r.answered, 'question')}.</p></div>
      </section>
      <div class="split">
        <section><h2>Strength by theme</h2><p class="soft">How likely you are to recall each fact today, averaged over the theme. Facts you haven’t met count as zero, and strength drifts down between reviews.</p>
          {content.chapters.map(ch => <div key={ch} class={`strengths ${hue(ch)}`}><h3>{CHAPTERS[ch].title}</h3><ul>{ms.filter(m => m.topic.chapter === ch).map(m => <li key={m.topic.id}><a href={`#/topic/${m.topic.id}`}><span>{m.topic.title}</span><b>{m.started ? `${Math.round(m.score * 100)}%` : 'Not started'}</b><Bar value={m.score} label={`${m.started} of ${m.total} facts met`} /></a></li>)}</ul></div>)}
        </section>
        <div><section><h2>Practice tests</h2>{s.mocks.length ? <><Chart s={s} /><MockList s={s} /></> : <p>None yet. <a href="#/mock">Sit one</a> whenever you like: it is a good way to find out what to learn.</p>}</section>
          <section><h2>Last five weeks</h2><Activity s={s} /></section></div>
      </div>
    </div>
  );
}

function Chart({ s }: { s: State }) {
  const list = s.mocks.slice(-12), w = 360, h = 150, x = (i: number) => (list.length === 1 ? w / 2 : 34 + (i * (w - 60)) / (list.length - 1)), y = (share: number) => h - 22 - share * (h - 40);
  const pts = list.map((m, i) => [x(i), y(m.score / m.items.length)] as const), pass = passMark(24) / 24;
  return (
    <svg class="chart" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Scores of your last ${plural(list.length, 'test')}: ${list.map(m => `${m.score} of ${m.items.length}`).join(', ')}. The pass mark is 18 of 24.`}>
      <path class="c-axis" d={`M24 ${y(0)}H${w - 8}`} /><path class="c-pass" d={`M24 ${y(pass)}H${w - 8}`} /><text x={w - 8} y={h - 6} text-anchor="end">dashed line: 18 to pass</text>
      <text x="0" y={y(1) + 4}>24</text><text x="8" y={y(0) + 4}>0</text>
      <path class="c-line" d={`M${pts.map(p => p.join(' ')).join('L')}`} />
      {pts.map(([a, b], i) => <g key={i}><circle class={list[i]!.score / list[i]!.items.length >= pass ? 'c-dot' : 'c-dot open'} cx={a} cy={b} r="5" /><text x={a} y={list[i]!.score / list[i]!.items.length >= pass ? b - 10 : b + 18} text-anchor="middle">{list[i]!.score}</text></g>)}
    </svg>
  );
}

function Activity({ s }: { s: State }) {
  const now = new Date(), monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) - 28);
  const days = Array.from({ length: 35 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
  const active = days.filter(d => s.days[dayKey(d.getTime())]?.n).length, total = days.reduce((t, d) => t + (s.days[dayKey(d.getTime())]?.n ?? 0), 0);
  return <><div class="weeks" aria-hidden="true">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} class="dow">{d}</span>)}{days.map(d => { const n = s.days[dayKey(d.getTime())]?.n ?? 0; return <span key={d.getTime()} class={`day l${n === 0 ? 0 : n < 10 ? 1 : n < 30 ? 2 : 3} ${dayKey(d.getTime()) === dayKey() ? 'now' : ''} ${d > now ? 'future' : ''}`}>{n || ''}</span>; })}</div><p class="soft">{total ? `${plural(total, 'question')} over ${plural(active, 'day')}. Days off are fine: gaps are part of how this works.` : 'Your answers will show here, day by day.'}</p></>;
}
