import { useEffect } from 'preact/hooks';
import { content } from '../app-content';
import { dueFacts, lessonDone, mastery, nextDue, nextLesson, weakest } from '../lib/learning';
import { readiness, readinessLabel } from '../lib/readiness';
import { dayKey, daysUntil, type State } from '../lib/state';
import { useStore } from '../lib/store';
import { useSync } from '../lib/sync';
import { SyncLine } from './Sync';
import { Legal } from '../ui/Account';
import { InstallCard } from '../ui/Install';
import { Bar, Emoji, Icon, Title, hue, plural } from '../ui/bits';
import { fetchAhead } from '../ui/Picture';
import { Poster, type Scene } from '../ui/Poster';

interface Step { scene: Scene; kicker: string; title: string; text: string; href: string; go: string; short: string }

/** Steps in order of usefulness. The first is the recommendation, the next two are offered quietly underneath. */
export function plan(s: State, now = Date.now()): Step[] {
  const steps: Step[] = [], due = dueFacts(content, s, now), lesson = nextLesson(content, s), ms = mastery(content, s, now);
  const covered = ms.reduce((t, m) => t + m.started, 0) / Math.max(1, content.facts.size);
  const mock: Step = { scene: 5, kicker: 'See where you stand', title: 'Sit a practice test', text: '24 questions, up to 45 minutes, marked like the real thing.', href: '#/mock', go: 'Go to the practice test', short: 'Sit a practice test' };
  const last = s.mocks.at(-1);
  if (s.active) steps.push({ scene: 5, kicker: 'Still running', title: 'Your practice test is open', text: 'The clock keeps going while you are away. Pick up at the question you left.', href: '#/mock', go: 'Back to the test', short: 'Go back to your test' });
  if (due.length) {
    const n = Math.min(due.length, s.settings.session);
    steps.push({ scene: 'viaduct', kicker: 'Ready to review', title: `${plural(n, 'fact')} worth a look back`, text: 'Pulling something back just as it starts to fade is what makes it last. About ' + plural(Math.max(1, Math.round(n * 0.4)), 'minute') + '.', href: '#/review', go: 'Start the review', short: `Review ${plural(n, 'fact')}` });
  }
  if (!s.active && covered >= 0.5 && (!last || now - last.at > 7 * 86400e3)) steps.push(mock);
  if (lesson) {
    const { topic, index } = lesson, l = topic.lessons[index]!;
    steps.push({ scene: topic.chapter, kicker: `Next lesson · ${topic.title}`, title: l.title, text: `${plural(l.facts.length, 'fact')} to meet, then a quick go at remembering them. About ${plural(Math.ceil(l.facts.length * 0.8) + 1, 'minute')}.`, href: `#/lesson/${topic.id}/${index}`, go: 'Start the lesson', short: `Learn: ${l.title}` });
  }
  const weak = weakest(ms)[0];
  if (weak?.started) steps.push({ scene: weak.topic.chapter, kicker: 'Your least settled theme', title: weak.topic.title, text: `${s.settings.session} mixed questions, leaning towards what is shakiest.`, href: `#/quiz/${weak.topic.id}`, go: 'Practise it', short: `Practise: ${weak.topic.title}` });
  if (!s.active && !steps.includes(mock)) steps.push(mock);
  return steps;
}

export function Today() {
  const s = useStore(), sync = useSync(), [first, ...rest] = plan(s), today = s.days[dayKey()] ?? { n: 0, right: 0, learned: 0 };
  const ready = readiness(content, s), left = s.settings.testDate ? daysUntil(s.settings.testDate) : null;
  const isNew = !Object.keys(s.facts).length && !s.mocks.length;
  const lessons = content.topics.flatMap(t => t.lessons), done = lessons.filter(l => lessonDone(s, l.facts)).length;
  const later = nextDue(content, s), backupDue = !sync.connected && ready.answered >= 100 && (!s.backupAt || Date.now() - s.backupAt > 14 * 86400e3);
  const near = left !== null && left >= 0 && left <= 7;
  useEffect(() => { const n = nextLesson(content, s); if (n) fetchAhead(n.topic.lessons[n.index]!.facts.map(id => content.facts.get(id))); }, [done]);
  if (!first) return <Title sub="No lessons could be loaded.">Today</Title>;
  return (
    <div class="today">
      <Title sub={isNew ? 'A few facts at a time, each with a picture, a place or a date to hang it on.' : undefined}>{isNew ? 'Welcome. Let’s start small.' : 'Today'}</Title>
      <a class={`hero ${typeof first.scene === 'number' ? hue(first.scene) : ''}`} href={first.href}>
        <Poster scene={!done && !s.mocks.length ? 'welcome' : first.scene} />
        <div class="hero-text">
          <p class="kicker">{first.kicker}</p>
          <h2>{first.title}</h2>
          <p>{first.text}</p>
          <span class="btn main">{first.go} <Icon name="next" size={20} /></span>
        </div>
      </a>
      {near && <a class="dayahead ch2" href="#/test-day"><Emoji e="🪪" /><span class="grow"><b>{left === 0 ? 'Your test is today' : left === 1 ? 'Your test is tomorrow' : `Your test is in ${left} days`}</b><small>See how the day goes and what to bring</small></span><Icon name="next" /></a>}
      <div class="today-more">
        {rest.length > 0 && <nav aria-label="Other things to do"><h2 class="small">Or, if you prefer</h2>
          <ul class="links">{rest.slice(0, 2).map(r => <li key={r.href}><a href={r.href}>{r.short}<Icon name="next" size={20} /></a></li>)}</ul></nav>}
        <section class="today-facts" aria-label="How it is going">
          <div>
            <p><b>{today.n}</b> of {s.settings.goal} questions today</p>
            <Bar value={today.n / s.settings.goal} label={`${today.n} of ${s.settings.goal} questions answered today`} />
            {today.n >= s.settings.goal && <p class="soft">That’s your goal for today. Stopping here is fine.</p>}
          </div>
          <div>
            <p><b>{done}</b> of {lessons.length} lessons finished</p>
            <Bar value={done / lessons.length} label={`${done} of ${lessons.length} lessons finished`} />
          </div>
          <a class="fact-link" href="#/progress"><span>Chance of passing today</span><b>{!ready.enough ? 'Not enough data yet' : ready.pass < 0.15 ? 'Early days' : readinessLabel(ready.pass)}</b></a>
          <a class="fact-link" href="#/settings"><span>Your test</span><b>{left === null ? 'Add a date' : left > 0 ? `in ${plural(left, 'day')}` : left === 0 ? 'is today. Good luck!' : 'date has passed'}</b></a>
          {!near && <a class="fact-link" href="#/test-day"><span>Test day</span><b>What to expect</b></a>}
        </section>
      </div>
      {done > 0 && <InstallCard />}
      <SyncLine />
      {!isNew && !dueFacts(content, s).length && later && <p class="soft">Nothing to review right now. The next facts come back {new Date(later).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}.</p>}
      {backupDue && <p class="strip-note"><Icon name="info" size={20} /> <span>Your progress lives only in this browser. <a href="#/settings">Save a copy</a> when you have a moment.</span></p>}
      <section class="about" aria-label="About Britlife">
        <p><b>Britlife</b> is a free, unofficial study companion for the Life in the UK test: short lessons, reviews, practice tests and progress tracking. You don’t need an account.</p>
        <p>If you choose to sign in with Google, Britlife uses only its own hidden folder in your Google Drive, to save your progress and bring it to your other devices.</p>
        <Legal />
      </section>
    </div>
  );
}
