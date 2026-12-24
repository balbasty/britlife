import type { ChapterId, Fact, NamedPlace, Question, Topic, TopicFile } from './types';

export interface Content {
  topics: Topic[];
  facts: Map<string, Fact>;
  questions: Map<string, Question>;
  topicOf: Map<string, Topic>; // fact id -> topic
  factsOf: Map<string, Fact[]>; // topic id -> facts in lesson order
  questionsOf: Map<string, Question[]>; // fact id -> questions for lessons, reviews and quizzes: none of those kept for practice tests
  chapters: ChapterId[];
}

export const CHAPTERS: Record<ChapterId, { title: string; short: string }> = {
  1: { title: 'Values and principles', short: 'Values' },
  2: { title: 'What is the UK?', short: 'The UK' },
  3: { title: 'A long and illustrious history', short: 'History' },
  4: { title: 'A modern, thriving society', short: 'Society' },
  5: { title: 'Government, law and your role', short: 'Government' },
};

const words = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
/** Tips, pictures, extra places and cues are optional extras: one that is not in order is dropped, never the fact. */
function tidy(f: Fact): Fact {
  const { places, image, cue, hook, ...rest } = f, out: Fact = rest;
  const good = Array.isArray(places) ? places.filter((p: NamedPlace) => words(p?.name) && Number.isFinite(p.lat) && Number.isFinite(p.lon)) : [];
  if (good.length > 1) { out.places = good; out.place ??= good[0]; }
  if (image && /^[\w-][\w.-]*\.svg$/.test(image.file) && words(image.alt) && words(image.look)) out.image = image;
  if (words(cue)) out.cue = cue;
  if (words(hook)) out.hook = hook;
  return out;
}

/** Builds lookups. Anything malformed or dangling is left out so a half-finished topic cannot break the app. */
export function buildContent(files: unknown[]): Content {
  const c: Content = { topics: [], facts: new Map(), questions: new Map(), topicOf: new Map(), factsOf: new Map(), questionsOf: new Map(), chapters: [] };
  const good = (files as TopicFile[])
    .filter(f => f?.topic?.id && Array.isArray(f.topic.lessons) && Array.isArray(f.facts) && Array.isArray(f.questions) && CHAPTERS[f.topic.chapter])
    .sort((a, b) => a.topic.chapter - b.topic.chapter || a.topic.order - b.topic.order);
  for (const file of good) {
    const own = new Map(file.facts.map(f => [f.id, tidy(f)]));
    for (const q of file.questions) {
      if (!q.facts?.length || !q.facts.every(id => own.has(id)) || !q.options?.length || !q.answer?.length || !q.answer.every(i => i in q.options)) continue;
      c.questions.set(q.id, q);
      if (!q.test) for (const id of q.facts) c.questionsOf.set(id, [...(c.questionsOf.get(id) ?? []), q]);
    }
    const usable = (id: string) => own.has(id) && c.questionsOf.has(id);
    const topic = { ...file.topic, lessons: file.topic.lessons.map(l => ({ ...l, facts: l.facts.filter(usable) })).filter(l => l.facts.length) };
    if (!topic.lessons.length) continue;
    c.topics.push(topic);
    const facts = topic.lessons.flatMap(l => l.facts).map(id => own.get(id)!);
    c.factsOf.set(topic.id, facts);
    for (const f of facts) { c.facts.set(f.id, f); c.topicOf.set(f.id, topic); }
  }
  c.chapters = [...new Set(c.topics.map(t => t.chapter))];
  return c;
}
