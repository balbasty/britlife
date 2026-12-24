import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { content, sets } from './app-content';
import { levelNamed } from './lib/learning';
import { setName } from './lib/mixups';
import { finishMock } from './lib/mock';
import { forgetPlaces, keptPlace, replace, useRoute } from './lib/router';
import { store, useStore } from './lib/store';
import { nudge } from './lib/sync';
import { firstPlace } from './lib/update';
import type { Level } from './lib/types';
import { Frame, NAV } from './ui/Frame';
import { Explore } from './screens/Explore';
import { How } from './screens/How';
import { Learn, LessonPage, TopicPage } from './screens/Learn';
import { MixUpSet, MixUps } from './screens/MixUps';
import { MockPage, Result } from './screens/Mock';
import { NotFound } from './screens/NotFound';
import { MapQuiz, TimelineQuiz } from './screens/PlaceQuiz';
import { Practise } from './screens/Practise';
import { Progress } from './screens/Progress';
import { PracticeQuiz, Review, missedQuiz, themeQuiz } from './screens/Review';
import { Settings } from './screens/Settings';
import { TestDay } from './screens/TestDay';
import { Today } from './screens/Today';

const TITLES: Record<string, string> = { lesson: 'Lesson', review: 'Review', quiz: 'Quiz', 'map-quiz': 'Map quiz', 'timeline-quiz': 'Timeline quiz', missed: 'What you missed', how: 'How this works', 'test-day': 'Your test day', result: 'Result', topic: 'Topic', 'mix-ups': 'Mix-ups' };

const dark = matchMedia('(prefers-color-scheme: dark)'), still = matchMedia('(prefers-reduced-motion: reduce)');
function applyLook() {
  const { theme, text, motion } = store.state.settings, d = document.documentElement.dataset;
  d.theme = theme === 'system' ? (dark.matches ? 'dark' : 'light') : theme;
  d.text = text;
  d.motion = motion === 'reduced' || still.matches ? 'reduced' : 'full';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', d.theme === 'dark' ? '#12211f' : '#e9eee6');
}
applyLook();

export function App() {
  const s = useStore(), [page = 'today', a = '', b = ''] = useRoute(), key = `${page}/${a}/${b}`;
  useEffect(applyLook, [s.settings.theme, s.settings.text, s.settings.motion]);
  useEffect(() => { dark.addEventListener('change', applyLook); still.addEventListener('change', applyLook); }, []);
  const running = useRef(s.active?.id);
  useEffect(() => { // finished here, timed out, or handed in from another tab
    const was = running.current;
    running.current = s.active?.id;
    if (was && !s.active) nudge();
    if (was && !s.active && page === 'mock' && s.mocks.some(m => m.id === was)) replace(`result/${was}`);
  }, [s.active?.id]);
  useEffect(() => { // hands the test in at the deadline on whichever screen is open, or on return if it passed meanwhile
    const m = s.active;
    if (!m) return;
    const check = () => { if (Date.now() >= m.deadline) store.update(x => finishMock(content, x, m.id)); };
    check();
    const t = setInterval(check, 1000);
    return () => clearInterval(t);
  }, [s.active?.id]);
  useLayoutEffect(() => { // before anything is painted, so that coming back to a list does not flash its top
    const y = firstPlace(), lineups = page === 'mix-ups' || (page === 'explore' && a === 'line-ups'), set = lineups && sets.find(x => x.id === (page === 'explore' ? b : a));
    if (!lineups) forgetPlaces();
    if (page !== 'explore' || lineups) scrollTo(0, y || (set ? 0 : keptPlace(page === 'explore' ? `${page}/${a}` : page)));
    document.title = `${set ? setName(set.id) : NAV.find(n => n.path === page)?.name ?? TITLES[page] ?? 'Life in the UK'} · Life in the UK study companion`;
  }, [key]);

  switch (page) { // sessions fill the screen; everything else sits inside the navigation
    case 'lesson': if (content.topics.find(t => t.id === a)?.lessons[Number(b)]) return <LessonPage id={a} index={Number(b)} />; break;
    case 'quiz': if (!b || levelNamed(b)) return <PracticeOr key={key} ids={a.split('+')} level={levelNamed(b) ?? undefined} />; break;
    case 'missed': return <PracticeQuiz key={key} ids={missedQuiz(a)} title="What you missed" exit={`#/result/${a}`} again={false} />;
    case 'review': return <Review />;
    case 'map-quiz': return <MapQuiz />;
    case 'timeline-quiz': return <TimelineQuiz />;
    case 'mix-ups': if (a) return <MixUpSet key={key} id={a} drill={b === 'drill'} />; break;
    case 'mock': if (s.active) return <MockPage />; break;
  }
  const inner = page === 'today' ? <Today /> : page === 'learn' ? <Learn /> : page === 'topic' ? <TopicPage id={a} /> : page === 'practise' ? <Practise /> : page === 'explore' ? <Explore tab={a} id={b} />
    : page === 'mix-ups' ? <MixUps /> : page === 'mock' ? <MockPage /> : page === 'result' ? <Result id={a} /> : page === 'progress' ? <Progress /> : page === 'settings' ? <Settings /> : page === 'how' ? <How /> : page === 'test-day' ? <TestDay /> : <NotFound />;
  return <Frame key={page === 'explore' ? page : key} page={page}>{inner}</Frame>;
}
const PracticeOr = ({ ids, level }: { ids: string[]; level?: Level }) => {
  const topics = content.topics.filter(t => ids.includes(t.id));
  return <PracticeQuiz ids={themeQuiz(topics.map(t => t.id), level)} level={level} title={topics.length === 1 ? topics[0]!.title : 'Mixed quiz'} exit="#/practise" again />;
};
