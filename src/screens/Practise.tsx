import { useState } from 'preact/hooks';
import { content, dated } from '../app-content';
import { mastery, weakest } from '../lib/learning';
import { contrastSets } from '../lib/mixups';
import { spots } from '../lib/places';
import { useStore } from '../lib/store';
import { Bar, Emoji, Icon, Title, hue, plural } from '../ui/bits';

export function Practise() {
  const s = useStore(), ms = mastery(content, s);
  const rows = [...ms].sort((a, b) => Number(b.started > 0) - Number(a.started > 0) || a.score - b.score);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]));
  const weak = weakest(ms).slice(0, 3).map(m => m.topic.id);
  return (
    <div class="practise">
      <Title>Practise</Title>
      <div class="split">
        <section class="pick">
          <div class="pickhead"><h2>Mixed quiz</h2>
            <button type="button" class="btn small" onClick={() => setPicked(weak)}>Pick my weak spots</button>
            <button type="button" class="btn small" onClick={() => setPicked(picked.length === ms.length ? [] : ms.map(m => m.topic.id))}>{picked.length === ms.length ? 'Clear' : 'All'}</button></div>
          <p class="soft">Choose one or more themes. Those you have started come first, weakest at the top.</p>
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
            {picked.length ? <a class="btn main" href={`#/quiz/${picked.join('+')}`}>Start {s.settings.session} questions on {plural(picked.length, 'theme')}</a> : <button type="button" class="btn main" disabled>Choose a theme to start</button>}
          </div>
        </section>
        <section class="ways">
          <h2>Other ways in</h2>
          <ul class="rows">
            <li><a href="#/map-quiz"><Icon name="pin" /><span class="grow"><b>Map quiz</b><small>Find {plural(spots(content).mapped.length, 'place')} by their position</small></span><Icon name="next" /></a></li>
            <li><a href="#/timeline-quiz"><Icon name="clock" /><span class="grow"><b>Timeline quiz</b><small>Slot {dated.length} events into order</small></span><Icon name="next" /></a></li>
            <li><a href="#/mix-ups"><Icon name="swap" /><span class="grow"><b>Mix-ups</b><small>{plural(contrastSets(content).length, 'set')} of things that are easy to confuse</small></span><Icon name="next" /></a></li>
            <li><a href="#/mock"><Icon name="mock" /><span class="grow"><b>Practice test</b><small>24 questions in 45 minutes, like the real one</small></span><Icon name="next" /></a></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
