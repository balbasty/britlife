import { useState } from 'preact/hooks';
import { content, dated, sets } from '../app-content';
import { LEVELS, factsAt, mastery, weakest } from '../lib/learning';
import { spots } from '../lib/places';
import { useStore } from '../lib/store';
import type { Level } from '../lib/types';
import { Bar, Emoji, Icon, Title, hue, plural } from '../ui/bits';

export function Practise() {
  const s = useStore(), ms = mastery(content, s);
  const rows = [...ms].sort((a, b) => Number(b.started > 0) - Number(a.started > 0) || a.score - b.score);
  const [picked, setPicked] = useState<string[]>([]), [level, setLevel] = useState<Level | 0>(0);
  const toggle = (id: string) => setPicked(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]));
  const weak = weakest(ms).slice(0, 3).map(m => m.topic.id);
  // One question for each fact, so this is the most a quiz can hold.
  const most = factsAt(content, picked, level || undefined).length, n = Math.min(most, s.settings.session), named = level ? `${LEVELS[level].toLowerCase()} ` : '';
  return (
    <div class="practise">
      <Title>Practise</Title>
      <nav class="tiles" aria-label="Other ways to practise">
        <a class="tile lead" href="#/mock"><Icon name="mock" size={30} /><span><b>Practice test</b><small>{s.active ? 'Yours is still running. Go back to it' : '24 questions in 45 minutes, like the real one'}</small></span></a>
        <a class="tile ch2" href="#/map-quiz"><Icon name="pin" /><span><b>Map quiz</b><small>{plural(spots(content).mapped.length, 'place')} to find</small></span></a>
        <a class="tile ch3" href="#/timeline-quiz"><Icon name="clock" /><span><b>Timeline quiz</b><small>{dated.length} events to order</small></span></a>
        <a class="tile ch5" href="#/mix-ups"><Icon name="swap" /><span><b>Mix-ups</b><small>{plural(sets.length, 'line-up')}</small></span></a>
      </nav>
      <section class="pick">
        <div class="pickhead"><h2>Mixed quiz</h2>
          <button type="button" class="btn small" onClick={() => setPicked(weak)}>Pick my weak spots</button>
          <button type="button" class="btn small" onClick={() => setPicked(picked.length === ms.length ? [] : ms.map(m => m.topic.id))}>{picked.length === ms.length ? 'Clear' : 'All'}</button></div>
        <p class="soft">Choose one or more themes. Those you have started come first, weakest at the top.</p>
        <div class="levels"><span id="level">Level</span><div class="seg" role="group" aria-labelledby="level">{([0, 1, 2, 3] as const).map(l => <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>{l ? LEVELS[l] : 'Any'}</button>)}</div></div>
        <ul class="themes">
          {rows.map(m => (
            <li key={m.topic.id} class={hue(m.topic.chapter)}><label>
              <input type="checkbox" checked={picked.includes(m.topic.id)} onChange={() => toggle(m.topic.id)} />
              <span class="box" aria-hidden="true"><Icon name="tick" size={18} /></span><Emoji e={m.topic.emoji} />
              <span class="grow"><b>{m.topic.title}</b>{m.started ? <Bar value={m.score} label={`Strength ${Math.round(m.score * 100)}%`} /> : <small>Not started</small>}</span>
              {m.started > 0 && <span class="pct">{Math.round(m.score * 100)}%</span>}
            </label></li>
          ))}
        </ul>
        <div class="startbar">
          {picked.length > 0 && most < s.settings.session && <p class="soft" role="status">{most ? `Only ${plural(most, 'fact')} there ${most === 1 ? 'has' : 'have'} ${level === 1 ? 'an' : 'a'} ${named}question, so this will be short.` : `There are no ${named}questions there. Try another level or theme.`}</p>}
          {n ? <a class="btn main" href={`#/quiz/${picked.join('+')}${level ? `/${LEVELS[level].toLowerCase()}` : ''}`}>Start {plural(n, `${named}question`)} on {plural(picked.length, 'theme')}</a> : <button type="button" class="btn main" disabled>{picked.length ? 'Nothing to start' : 'Choose a theme to start'}</button>}
        </div>
      </section>
    </div>
  );
}
