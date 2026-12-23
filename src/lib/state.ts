
/** FSRS memory state for one fact. Times are epoch milliseconds. */
export interface Memory { due: number; last: number; s: number; d: number; reps: number; lapses: number; st: number }
export interface FactState {
  m?: Memory; // present once the fact has entered the review schedule
  learned?: number; // when its lesson was finished
  lastQ?: string; // question most recently shown for it
}
export interface QuestionState { n: number; right: number; last: number }
export interface MockItem { q: string; a: number[] }
export interface Mock { id: string; at: number; secs: number; score: number; items: MockItem[] }
export interface ActiveMockItem extends MockItem { order: number[]; flag: boolean }
export interface ActiveMock { id: string; startedAt: number; deadline: number; cur: number; items: ActiveMockItem[] }
export interface Day { n: number; right: number; learned: number }
export interface Settings {
  testDate: string | null; goal: number; session: number;
  theme: 'system' | 'light' | 'dark'; text: 'normal' | 'large' | 'larger'; motion: 'system' | 'reduced'; shuffle: boolean;
}
export interface State {
  v: 1; createdAt: number; updatedAt: number; backupAt: number | null;
  facts: Record<string, FactState>;
  questions: Record<string, QuestionState>;
  /** Answers given to facts the app had not taught or scheduled yet: an estimate of prior knowledge. */
  fresh: { n: number; right: number };
  days: Record<string, Day>;
  mocks: Mock[];
  active: ActiveMock | null;
  settings: Settings;
}

export const VERSION = 1;
export const MAX_FILE = 4 * 1024 * 1024;
const MAX_MOCKS = 200;

export const defaultSettings = (): Settings => ({ testDate: null, goal: 20, session: 10, theme: 'system', text: 'normal', motion: 'system', shuffle: true });
export function newState(now = Date.now()): State {
  return { v: 1, createdAt: now, updatedAt: now, backupAt: null, facts: {}, questions: {}, fresh: { n: 0, right: 0 }, days: {}, mocks: [], active: null, settings: defaultSettings() };
}

export class StateError extends Error {}
export class NewerVersionError extends StateError {}

type Obj = Record<string, unknown>;
const ID = /^[a-z0-9][a-z0-9-]{0,60}\.[a-z0-9][a-z0-9._-]{0,100}$/i; // the dot also rules out names such as "constructor"
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const TIME_MAX = 8.64e15;

function bad(path: string): never { throw new StateError(`The file has something unexpected at “${path}”.`); }
function obj(x: unknown, path: string): Obj { return typeof x === 'object' && x !== null && !Array.isArray(x) ? (x as Obj) : bad(path); }
function arr(x: unknown, path: string, max: number): unknown[] { return Array.isArray(x) && x.length <= max ? x : bad(path); }
function num(x: unknown, path: string, min: number, max: number): number { return typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max ? x : bad(path); }
function int(x: unknown, path: string, min: number, max: number): number { return Number.isInteger(x) ? num(x, path, min, max) : bad(path); }
function time(x: unknown, path: string): number { return num(x, path, 0, TIME_MAX); }
function str(x: unknown, path: string, re: RegExp): string { return typeof x === 'string' && re.test(x) ? x : bad(path); }
function oneOf<T extends string | number>(x: unknown, path: string, values: readonly T[]): T { return values.includes(x as T) ? (x as T) : bad(path); }
function record<T>(x: unknown, path: string, key: RegExp, max: number, read: (v: unknown, p: string) => T): Record<string, T> {
  const entries = Object.entries(obj(x, path));
  if (entries.length > max) bad(path);
  return Object.fromEntries(entries.map(([k, v]) => [str(k, path, key), read(v, `${path}.${k.slice(0, 40)}`)]));
}
const answers = (x: unknown, p: string) => {
  const a = arr(x, p, 4).map(i => int(i, p, 0, 3));
  return new Set(a).size === a.length ? a : bad(p);
};
const isDate = (s: string) => DAY.test(s) && !Number.isNaN(Date.parse(s));

function readFact(x: unknown, p: string): FactState {
  const o = obj(x, p), f: FactState = {};
  if (o.m !== undefined) {
    const m = obj(o.m, `${p}.m`);
    f.m = {
      due: time(m.due, `${p}.due`), last: time(m.last, `${p}.last`), s: num(m.s, `${p}.s`, 0.0001, 100000), d: num(m.d, `${p}.d`, 0.1, 10),
      reps: int(m.reps, `${p}.reps`, 0, 1e6), lapses: int(m.lapses, `${p}.lapses`, 0, 1e6), st: int(m.st, `${p}.st`, 0, 3),
    };
  }
  if (o.learned !== undefined) f.learned = time(o.learned, `${p}.learned`);
  if (o.lastQ !== undefined) f.lastQ = str(o.lastQ, `${p}.lastQ`, ID);
  return f;
}
function readSettings(x: unknown): Settings {
  const o = obj(x, 'settings');
  if (typeof o.shuffle !== 'boolean') bad('settings.shuffle');
  if (o.testDate !== null && !(typeof o.testDate === 'string' && isDate(o.testDate))) bad('settings.testDate');
  return {
    testDate: o.testDate as string | null, goal: int(o.goal, 'settings.goal', 5, 200), session: oneOf(o.session, 'settings.session', [5, 10, 20]),
    theme: oneOf(o.theme, 'settings.theme', ['system', 'light', 'dark']), text: oneOf(o.text, 'settings.text', ['normal', 'large', 'larger']),
    motion: oneOf(o.motion, 'settings.motion', ['system', 'reduced']), shuffle: o.shuffle as boolean,
  };
}
function readActive(x: unknown): ActiveMock | null {
  if (x === null) return null;
  const o = obj(x, 'active');
  const items = arr(o.items, 'active.items', 24).map((it, i) => {
    const p = `active.items.${i}`, v = obj(it, p), order = answers(v.order, p);
    if (order.length < 2 || order.some(k => k >= order.length)) bad(p);
    return { q: str(v.q, p, ID), a: answers(v.a, p), order, flag: v.flag === true };
  });
  if (!items.length) bad('active.items');
  const startedAt = time(o.startedAt, 'active.startedAt'), deadline = time(o.deadline, 'active.deadline');
  if (deadline <= startedAt || deadline - startedAt > 3 * 3600e3) bad('active.deadline');
  return { id: str(o.id, 'active.id', /^[a-z0-9-]{1,64}$/i), startedAt, deadline, cur: int(o.cur, 'active.cur', 0, items.length - 1), items };
}

// Add a step here when VERSION goes up: each turns version n into n + 1.
const migrations: Record<number, (old: Obj) => Obj> = {};

/** Rebuilds a state from untrusted data, field by field. Throws StateError on anything out of place; unknown fields are dropped. */
export function parseState(input: unknown): State {
  let o = obj(input, 'file');
  if (typeof o.v !== 'number' || !Number.isInteger(o.v) || o.v < 1) bad('version');
  if ((o.v as number) > VERSION) throw new NewerVersionError('This was saved by a newer version of the app. Reload the page to update, then try again.');
  while ((o.v as number) < VERSION) o = (migrations[o.v as number] ?? (() => bad('version')))(o);
  const fresh = obj(o.fresh, 'fresh');
  const n = int(fresh.n, 'fresh.n', 0, 1e7);
  const mocks = arr(o.mocks, 'mocks', MAX_MOCKS).map((x, i): Mock => {
    const p = `mocks.${i}`, m = obj(x, p);
    const items = arr(m.items, p, 24).map(it => { const v = obj(it, p); return { q: str(v.q, p, ID), a: answers(v.a, p) }; });
    return { id: str(m.id, p, /^[a-z0-9-]{1,64}$/i), at: time(m.at, p), secs: num(m.secs, p, 0, 3 * 3600), score: int(m.score, p, 0, items.length), items };
  });
  return {
    v: 1, createdAt: time(o.createdAt, 'createdAt'), updatedAt: time(o.updatedAt, 'updatedAt'),
    backupAt: o.backupAt === null ? null : time(o.backupAt, 'backupAt'),
    facts: record(o.facts, 'facts', ID, 5000, readFact),
    questions: record(o.questions, 'questions', ID, 10000, (v, p) => {
      const q = obj(v, p), total = int(q.n, p, 0, 1e6);
      return { n: total, right: int(q.right, p, 0, total), last: time(q.last, p) };
    }),
    fresh: { n, right: int(fresh.right, 'fresh.right', 0, n) },
    days: record(o.days, 'days', DAY, 5000, (v, p) => {
      const d = obj(v, p), total = int(d.n, p, 0, 1e5);
      return { n: total, right: int(d.right, p, 0, total), learned: int(d.learned, p, 0, 1e5) };
    }),
    mocks, active: readActive(o.active), settings: readSettings(o.settings),
  };
}

/**
 * Combines two histories. Per item the one touched last wins; counters take the larger value (never the sum), so
 * merging the same file twice changes nothing. Settings and an unfinished mock stay as they are on this device.
 */
export function mergeStates(mine: State, theirs: State): State {
  const keys = <T>(a: Record<string, T>, b: Record<string, T>) => [...new Set([...Object.keys(a), ...Object.keys(b)])];
  const facts: State['facts'] = {};
  for (const k of keys(mine.facts, theirs.facts)) {
    const a = mine.facts[k] ?? {}, b = theirs.facts[k] ?? {};
    const newer = (b.m?.last ?? -1) > (a.m?.last ?? -1) ? b : a;
    const learned = Math.min(a.learned ?? Infinity, b.learned ?? Infinity);
    facts[k] = { ...newer, ...(Number.isFinite(learned) ? { learned } : {}) };
  }
  const questions: State['questions'] = {};
  for (const k of keys(mine.questions, theirs.questions)) {
    const a = mine.questions[k], b = theirs.questions[k];
    questions[k] = !a ? b! : !b ? a : b.n > a.n || (b.n === a.n && b.last > a.last) ? b : a;
  }
  const days: State['days'] = {};
  for (const k of keys(mine.days, theirs.days)) {
    const a = mine.days[k], b = theirs.days[k];
    days[k] = !a ? b! : !b ? a : b.n > a.n ? b : a;
  }
  const mocks = [...new Map([...theirs.mocks, ...mine.mocks].map(m => [m.id, m])).values()].sort((a, b) => a.at - b.at).slice(-MAX_MOCKS);
  return {
    ...mine, createdAt: Math.min(mine.createdAt, theirs.createdAt), updatedAt: Math.max(mine.updatedAt, theirs.updatedAt),
    facts, questions, days, mocks, fresh: theirs.fresh.n > mine.fresh.n ? theirs.fresh : mine.fresh, active: mine.active,
  };
}

export const addMock = (mocks: Mock[], m: Mock) => [...mocks, m].slice(-MAX_MOCKS);

/** Local calendar day, so "today" matches the person's clock. */
export function dayKey(t = Date.now()): string {
  const d = new Date(t);
  return `${String(d.getFullYear()).padStart(4, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function daysUntil(date: string, now = Date.now()): number {
  return Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${dayKey(now)}T00:00:00Z`)) / 86400e3);
}
export function summarise(s: State) {
  return {
    facts: Object.values(s.facts).filter(f => f.m).length, mocks: s.mocks.length,
    answers: Object.values(s.days).reduce((t, d) => t + d.n, 0), updatedAt: s.updatedAt,
  };
}
