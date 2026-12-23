import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { content } from '../app-content';
import { CHAPTERS } from '../lib/content';
import { completeLesson, isRight, lessonDone, makeItem, mastery, nextLesson, applyAnswer, type Item } from '../lib/learning';
import { shuffle } from '../lib/random';
import { store, useStore } from '../lib/store';
import type { Topic } from '../lib/types';
import { Bar, Emoji, Icon, Rich, Title, hue, plural, useKeys } from '../ui/bits';
import { FactCard } from '../ui/FactView';
import { Thumb, fetchAhead } from '../ui/Picture';
import { Poster } from '../ui/Poster';
import { QuestionCard, keyChoice } from '../ui/QuestionCard';
import { Quiz, type Outcome } from '../ui/Quiz';
import { Session } from '../ui/Session';
import { NotFound } from './NotFound';

export function Learn() {
  const s = useStore(), up = nextLesson(content, s), ms = new Map(mastery(content, s).map(m => [m.topic.id, m]));
  return (
    <>
      <Title sub="Five chapters, in the order of the official handbook. Start anywhere.">Learn</Title>
      <div class="chapters">
        {content.chapters.map(ch => (
          <section key={ch} class={`chapter ${hue(ch)}`}>
            <div class="chapter-head"><Poster scene={ch} /><h2><span>Chapter {ch}</span>{CHAPTERS[ch].title}</h2></div>
            <ul class="rows">
              {content.topics.filter(t => t.chapter === ch).map(t => {
                const done = t.lessons.filter(l => lessonDone(s, l.facts)).length;
                return <li key={t.id}><a href={`#/topic/${t.id}`}>
                  <Emoji e={t.emoji} />
                  <span class="grow"><b>{t.title}</b><small>{done === t.lessons.length ? `All ${done} lessons done · strength ${Math.round(ms.get(t.id)!.score * 100)}%` : done ? `${done} of ${plural(t.lessons.length, 'lesson')} done` : plural(t.lessons.length, 'lesson')}</small></span>
                  {up?.topic === t && <span class="tag">Next</span>}
                  {done === t.lessons.length ? <Icon name="tick" /> : <Icon name="next" />}
                </a></li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

export function TopicPage({ id }: { id: string }) {
  const s = useStore(), t = content.topics.find(x => x.id === id);
  if (!t) return <NotFound />;
  const next = t.lessons.findIndex(l => !lessonDone(s, l.facts)), m = mastery(content, s).find(x => x.topic === t)!;
  return (
    <div class={`topic ${hue(t.chapter)}`}>
      <a class="backlink" href="#/learn"><Icon name="back" size={20} /> All chapters</a>
      <div class="topic-head"><Poster scene={t.chapter} /><Title sub={t.summary}>{t.title}</Title></div>
      <div class="split">
        <section><h2>The story</h2><p class="story"><Rich text={t.story} /></p>
          {m.started > 0 && <div class="strength"><p>Strength now <b>{Math.round(m.score * 100)}%</b></p><Bar value={m.score} label={`Strength ${Math.round(m.score * 100)}%`} /><a class="btn" href={`#/quiz/${t.id}`}>Practise this theme</a></div>}
        </section>
        <section><h2>Lessons</h2>
          <ol class="rows numbered">
            {t.lessons.map((l, i) => {
              const done = lessonDone(s, l.facts);
              return <li key={i}><a href={`#/lesson/${t.id}/${i}`}><span class={`num ${done ? 'done' : ''}`}>{done ? <Icon name="tick" size={18} /> : i + 1}</span>
                <span class="grow"><b>{l.title}</b><small>{done ? 'Done. Open to read again' : plural(l.facts.length, 'fact')}</small></span>{i === next && <span class="tag">Next</span>}<Icon name="next" /></a></li>;
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}

type Stage = 'story' | 'pretest' | 'cards' | 'quiz' | 'done';
export function LessonPage({ id, index }: { id: string; index: number }) {
  const t = content.topics.find(x => x.id === id);
  return t?.lessons[index] ? <LessonRun key={`${id}/${index}`} t={t} index={index} /> : <NotFound />;
}

function LessonRun({ t, index }: { t: Topic; index: number }) {
  const lesson = t.lessons[index]!, facts = lesson.facts.map(id => content.facts.get(id)!), exit = `#/topic/${t.id}`;
  const [stage, setStage] = useState<Stage>('story');
  const [card, setCard] = useState(0);
  const [outcome, setOutcome] = useState<Outcome[]>([]);
  const [quiz, setQuiz] = useState<Item[]>([]);
  const again = useRef(lessonDone(store.state, lesson.facts)).current;
  const pre = useMemo(() => makeItem(content, store.state, shuffle(lesson.facts)[0]!), []);
  const startQuiz = () => { setQuiz(shuffle(lesson.facts).map(f => makeItem(content, store.state, f))); setStage('quiz'); };
  const forward = () => (card + 1 < facts.length ? setCard(card + 1) : startQuiz());
  useKeys(key => {
    if (stage === 'story' && key === 'Enter') setStage('cards');
    if (stage === 'cards') { if (key === 'Enter' || key === 'ArrowRight') forward(); else if (key === 'ArrowLeft' && card > 0) setCard(card - 1); }
  });
  useEffect(() => { // this lesson's pictures, then the one after it
    const n = nextLesson(content, { ...store.state, facts: { ...store.state.facts, ...Object.fromEntries(lesson.facts.map(id => [id, { learned: 1 }])) } }, t);
    fetchAhead([...lesson.facts, ...(n ? n.topic.lessons[n.index]!.facts : [])].map(id => content.facts.get(id)));
  }, []);
  const kicker = <p class="kicker">{t.title} · lesson {index + 1} of {t.lessons.length}</p>;

  if (stage === 'pretest') return <Pretest item={pre} title={lesson.title} exit={exit} onDone={() => setStage('cards')} />;
  if (stage === 'quiz') return <Quiz title={lesson.title} items={quiz} source="lesson" confidence={false} exit={exit} onDone={r => { store.update(s => completeLesson(s, lesson.facts)); setOutcome(r); setStage('done'); }} />;
  if (stage === 'done') {
    const next = nextLesson(content, store.state, t), firsts = outcome.filter(o => o.first).length;
    return (
      <Session title={lesson.title} exit={exit} progress={1} scrollKey="done" actions={next ? <><a class="btn" href="#/today">Stop here</a><a class="btn main" href={`#/lesson/${next.topic.id}/${next.index}`}>Next lesson</a></> : <a class="btn main" href="#/today">Finish</a>}>
        <div class={`finish ${hue(t.chapter)}`}>
          <Title sub={`${firsts} of ${facts.length} came back first time. ${firsts === facts.length ? 'They return in a few days, once they have had time to fade a little.' : 'The others return tomorrow, which is exactly how they stick.'}`}>{again ? 'Lesson revisited' : 'Lesson done'}</Title>
          <h2 class="small">What you covered</h2>
          <ul class="plainfacts">{facts.map(f => <li key={f.id}><Thumb fact={f} /><span><b>{f.title}</b><small><Rich text={f.text} /></small></span></li>)}</ul>
          {next && <p class="soft">Up next: {next.topic === t ? '' : `${next.topic.title}, `}{next.topic.lessons[next.index]!.title}.</p>}
        </div>
      </Session>
    );
  }
  if (stage === 'story') return (
    <Session title={lesson.title} exit={exit} progress={0} scrollKey="story" actions={<><button type="button" class="btn" onClick={() => setStage('pretest')}>Quiz me first</button><button type="button" class="btn main" onClick={() => setStage('cards')}>Start</button></>}>
      <div class={`intro ${hue(t.chapter)}`}>
        <Poster scene={t.chapter} />
        <div>
          {kicker}<Title>{lesson.title}</Title>
          {index === 0 ? <p class="story"><Rich text={t.story} /></p> : <><p class="story">{t.summary}</p><details><summary>Read the whole story again</summary><p class="story"><Rich text={t.story} /></p></details></>}
          <h2 class="small">In this lesson</h2>
          <ul class="cues">{facts.map(f => <li key={f.id}><Thumb fact={f} /> {f.title}</li>)}</ul>
          <p class="soft">“Quiz me first” asks one question before you read. Getting it wrong is fine: having a guess helps the answer stand out.</p>
        </div>
      </div>
    </Session>
  );
  const last = card + 1 === facts.length;
  return (
    <Session title={lesson.title} exit={exit} progress={(card + 1) / (facts.length + 1)} progressText={`Fact ${card + 1} of ${facts.length}`} aside={<span class="count">{card + 1}/{facts.length}</span>} scrollKey={card}
      actions={<><button type="button" class="btn" disabled={card === 0} onClick={() => setCard(card - 1)}>Back</button><button type="button" class="btn main" onClick={forward}>{last ? 'Now remember them' : 'Next fact'}</button></>}>
      <FactCard key={card} fact={facts[card]!} />
      <p class="sr" aria-live="polite">Fact {card + 1} of {facts.length}: {facts[card]!.title}</p>
    </Session>
  );
}

function Pretest({ item, title, exit, onDone }: { item: Item; title: string; exit: string; onDone: () => void }) {
  const [chosen, setChosen] = useState<number[]>([]), [revealed, setRevealed] = useState(false);
  const ready = chosen.length === item.q.answer.length, right = isRight(item.q, chosen);
  const act = () => {
    if (revealed) return onDone();
    if (!ready) return;
    store.update(s => applyAnswer(s, { question: item.q, correct: right, source: 'pretest', factId: item.factId }));
    setRevealed(true);
  };
  useKeys(key => { if (key === 'Enter') return act(); const pick = !revealed && keyChoice(item.q, item.order, chosen, key); if (pick) setChosen(pick); });
  return (
    <Session title={title} exit={exit} progress={0} scrollKey="pre" actions={<button type="button" class="btn main" disabled={!ready} onClick={act}>{revealed ? 'Show me the facts' : 'Have a guess'}</button>}>
      <div class="quiz"><div><QuestionCard q={item.q} order={item.order} chosen={chosen} revealed={revealed} onChoose={setChosen} focusKey="pre" />
        {revealed && <p class="strip-note" role="status">{right ? 'Good guess.' : 'Now you know what to look out for.'} You are about to meet this fact properly.</p>}</div></div>
    </Session>
  );
}
