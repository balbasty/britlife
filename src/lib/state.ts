
/** FSRS memory state for one fact. Times are epoch milliseconds. */
export interface Memory { due: number; last: number; s: number; d: number; reps: number; lapses: number; st: number }
export interface FactState {
  m?: Memory; // present once the fact has entered the review schedule
  learned?: number; // when its lesson was finished
  lastQ?: string; // question most recently shown for it
}
export interface QuestionState { n: number; right: number; last: number }
/** Answered first time on facts not met before. `levels` splits them into easy, medium and hard; answers from before version 3 are only in the totals. */
export interface Fresh { n: number; right: number; levels?: { n: number; right: number }[] }
/** `met` when the fact was being remembered here at the time. `order` is what was on screen: indexes into the question's options, which may hold more. Tests from before version 3 have none. */
export interface MockItem { q: string; a: number[]; order?: number[]; met?: true }
export interface Mock { id: string; at: number; secs: number; score: number; items: MockItem[] }
export interface ActiveMockItem extends MockItem { order: number[]; flag: boolean }
export interface ActiveMock { id: string; startedAt: number; deadline: number; cur: number; items: ActiveMockItem[] }
export interface Day { n: number; right: number; learned: number }
export interface Settings {
  testDate: string | null; goal: number; session: number;
  theme: 'system' | 'light' | 'dark'; text: 'normal' | 'large' | 'larger'; motion: 'system' | 'reduced'; shuffle: boolean;
}
export interface State {
  v: 3; createdAt: number; updatedAt: number; backupAt: number | null;
  resetAt: number; // when progress was last erased on purpose, 0 for never
  prefsAt: number; // when the study settings last changed
  facts: Record<string, FactState>;
  questions: Record<string, QuestionState>;
  /** Answers outside practice tests to facts the app had not taught or scheduled yet: what this person knew already. */
  fresh: Fresh;
  days: Record<string, Day>;
  mocks: Mock[];
  active: ActiveMock | null;
  settings: Settings;
}

export const VERSION = 3;
export const MAX_FILE = 4 * 1024 * 1024;
const MAX_MOCKS = 200;
const MARK_MAX = Date.UTC(2100, 0, 1);

export const defaultSettings = (): Settings => ({ testDate: null, goal: 20, session: 10, theme: 'system', text: 'normal', motion: 'system', shuffle: true });
export function newState(now = Date.now()): State {
  return { v: 3, createdAt: now, updatedAt: now, backupAt: null, resetAt: 0, prefsAt: 0, facts: {}, questions: {}, fresh: { n: 0, right: 0 }, days: {}, mocks: [], active: null, settings: defaultSettings() };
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
const MAX_OPTIONS = 8; // written for one question. At most four are on screen
const answers = (x: unknown, p: string) => {
  const a = arr(x, p, 4).map(i => int(i, p, 0, MAX_OPTIONS - 1));
  return new Set(a).size === a.length ? a : bad(p);
};
const order = (x: unknown, p: string) => { const o = answers(x, p); return o.length < 2 ? bad(p) : o; };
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
function readFresh(x: unknown): Fresh {
  const pair = (y: unknown, p: string) => { const o = obj(y, p), n = int(o.n, `${p}.n`, 0, 1e7); return { n, right: int(o.right, `${p}.right`, 0, n) }; };
  const all = pair(x, 'fresh'), split = (x as Obj).levels;
  if (split === undefined) return all;
  const levels = arr(split, 'fresh.levels', 3).map(y => pair(y, 'fresh.levels')), sum = (k: 'n' | 'right') => levels.reduce((t, l) => t + l[k], 0);
  return levels.length === 3 && sum('right') <= all.right && sum('n') - sum('right') <= all.n - all.right ? { ...all, levels } : bad('fresh.levels');
}
function readActive(x: unknown): ActiveMock | null {
  if (x === null) return null;
  const o = obj(x, 'active');
  const items = arr(o.items, 'active.items', 24).map((it, i) => {
    const p = `active.items.${i}`, v = obj(it, p);
    return { q: str(v.q, p, ID), a: answers(v.a, p), order: order(v.order, p), flag: v.flag === true };
  });
  if (!items.length) bad('active.items');
  const startedAt = time(o.startedAt, 'active.startedAt'), deadline = time(o.deadline, 'active.deadline');
  if (deadline <= startedAt || deadline - startedAt > 3 * 3600e3) bad('active.deadline');
  return { id: str(o.id, 'active.id', /^[a-z0-9-]{1,64}$/i), startedAt, deadline, cur: int(o.cur, 'active.cur', 0, items.length - 1), items };
}

// Add a step here when VERSION goes up: each turns version n into n + 1.
const migrations: Record<number, (old: Obj) => Obj> = {
  // Settings chosen before changes were dated should still win over untouched defaults on another device.
  1: old => ({ ...old, v: 2, resetAt: 0, prefsAt: STUDY.some(k => (old.settings as Obj | undefined)?.[k] !== defaultSettings()[k]) ? 1 : 0 }),
  // Nothing to change. The number went up because an older app would take answers beyond the fourth option for damage.
  2: old => ({ ...old, v: 3 }),
};

/** Rebuilds a state from untrusted data, field by field. Throws StateError on anything out of place; unknown fields are dropped. */
export function parseState(input: unknown): State {
  let o = obj(input, 'file');
  if (typeof o.v !== 'number' || !Number.isInteger(o.v) || o.v < 1) bad('version');
  if ((o.v as number) > VERSION) throw new NewerVersionError('This was saved by a newer version of the app. Reload the page to update, then try again.');
  while ((o.v as number) < VERSION) o = (migrations[o.v as number] ?? (() => bad('version')))(o);
  const mocks = arr(o.mocks, 'mocks', MAX_MOCKS).map((x, i): Mock => {
    const p = `mocks.${i}`, m = obj(x, p);
    const items = arr(m.items, p, 24).map(it => { const v = obj(it, p); return { q: str(v.q, p, ID), a: answers(v.a, p), ...(v.order === undefined ? {} : { order: order(v.order, p) }), ...(v.met === true ? { met: true as const } : {}) }; });
    return { id: str(m.id, p, /^[a-z0-9-]{1,64}$/i), at: time(m.at, p), secs: num(m.secs, p, 0, 3 * 3600), score: int(m.score, p, 0, items.length), items };
  });
  return {
    v: 3, createdAt: time(o.createdAt, 'createdAt'), updatedAt: time(o.updatedAt, 'updatedAt'),
    backupAt: o.backupAt === null ? null : time(o.backupAt, 'backupAt'),
    resetAt: num(o.resetAt, 'resetAt', 0, MARK_MAX), prefsAt: num(o.prefsAt, 'prefsAt', 0, MARK_MAX),
    facts: record(o.facts, 'facts', ID, 5000, readFact),
    questions: record(o.questions, 'questions', ID, 10000, (v, p) => {
      const q = obj(v, p), total = int(q.n, p, 0, 1e6);
      return { n: total, right: int(q.right, p, 0, total), last: time(q.last, p) };
    }),
    fresh: readFresh(o.fresh),
    days: record(o.days, 'days', DAY, 5000, (v, p) => {
      const d = obj(v, p), total = int(d.n, p, 0, 1e5);
      return { n: total, right: int(d.right, p, 0, total), learned: int(d.learned, p, 0, 1e5) };
    }),
    mocks, active: readActive(o.active), settings: readSettings(o.settings),
  };
}

type Rank = readonly (number | string)[];
/** Picks the higher-ranked value. Ranks cover every field, so a tie means the two are equal and the order asked in never matters. */
function higher<T>(a: T, b: T, rank: (x: T) => Rank): T {
  const p = rank(a), q = rank(b);
  for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i]! > q[i]! ? a : b;
  return a;
}
function join<T>(a: Record<string, T>, b: Record<string, T>, both: (x: T, y: T) => T): Record<string, T> {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Object.hasOwn(a, k) ? both(a[k]!, v) : v;
  return out;
}
export function joinMocks(a: Mock[], b: Mock[], max = MAX_MOCKS): Mock[] {
  const rank = (m: Mock) => [m.at, m.id, m.score, m.secs, JSON.stringify(m.items)], all = new Map<string, Mock>();
  for (const m of [...a, ...b]) all.set(m.id, all.has(m.id) ? higher(all.get(m.id)!, m, rank) : m);
  return [...all.values()].sort((x, y) => x.at - y.at || (x.id < y.id ? -1 : 1)).slice(-max);
}
const STUDY = ['testDate', 'goal', 'session', 'shuffle'] as const;
const study = (s: Settings) => ({ testDate: s.testDate, goal: s.goal, session: s.session, shuffle: s.shuffle });

/**
 * Combines two copies. Every part takes a maximum or a union, never a sum, so the result is the same in whatever order
 * and however often copies meet: that is what lets devices sync through a plain file without locks.
 *
 * - `resetAt` marks when progress was last erased. A copy from before the latest erasure contributes no history at all.
 * - A fact, or a question's counters, comes whole from whichever copy has the later activity.
 * - Look, an unfinished test and the backup date belong to a device and stay as they are in `mine`.
 */
export function mergeStates(mine: State, theirs: State): State {
  const prefs = higher(mine, theirs, x => [x.prefsAt, x.settings.testDate ?? '', x.settings.goal, x.settings.session, +x.settings.shuffle]);
  const shared = {
    createdAt: Math.min(mine.createdAt, theirs.createdAt), updatedAt: Math.max(mine.updatedAt, theirs.updatedAt),
    resetAt: Math.max(mine.resetAt, theirs.resetAt), prefsAt: prefs.prefsAt, settings: { ...mine.settings, ...study(prefs.settings) },
  };
  if (mine.resetAt !== theirs.resetAt) {
    const { facts, questions, fresh, days, mocks } = mine.resetAt > theirs.resetAt ? mine : theirs;
    const active = mine.active && mine.active.startedAt > shared.resetAt ? mine.active : null;
    return { ...mine, ...shared, facts, questions, fresh, days, mocks, active };
  }
  return {
    ...mine, ...shared,
    facts: join(mine.facts, theirs.facts, (a, b) => {
      const last = higher(a, b, ({ m, lastQ = '' }) => (m ? [m.last, m.reps, m.lapses, m.due, m.s, m.d, m.st, lastQ] : [-1, 0, 0, 0, 0, 0, 0, lastQ]));
      const learned = Math.min(a.learned ?? Infinity, b.learned ?? Infinity);
      const { learned: _, ...rest } = last;
      return Number.isFinite(learned) ? { ...rest, learned } : rest;
    }),
    questions: join(mine.questions, theirs.questions, (a, b) => higher(a, b, q => [q.n, q.last, q.right])),
    days: join(mine.days, theirs.days, (a, b) => ({ n: Math.max(a.n, b.n), right: Math.max(a.right, b.right), learned: Math.max(a.learned, b.learned) })),
    fresh: higher(mine.fresh, theirs.fresh, f => [f.n, f.right, ...[0, 1, 2].flatMap(i => [f.levels?.[i]?.n ?? 0, f.levels?.[i]?.right ?? 0])]),
    mocks: joinMocks(mine.mocks, theirs.mocks),
  };
}
/** Merges untrusted data and checks the result still fits the limits, so a bad copy can never leave an unreadable state behind. */
export const mergeChecked = (mine: State, theirs: State): State => parseState(mergeStates(mine, theirs));

const later = (t: number) => Math.min(Math.max(Date.now(), t + 1), MARK_MAX); // a slow clock must not make a new mark look older
export const erase = (s: State): State => ({ ...newState(), settings: s.settings, prefsAt: s.prefsAt, resetAt: later(s.resetAt) });
export const isEmpty = (s: State) => !Object.keys(s.facts).length && !s.mocks.length;
/**
 * Loads a file in place of what is here. On a device with progress this counts as erasing first, so old progress cannot
 * return by sync. The file's own marks stay out of it: they may come from another history, or a wrong clock.
 */
export function replaceWith(mine: State, file: State): State {
  return { ...file, resetAt: isEmpty(mine) ? mine.resetAt : later(mine.resetAt), prefsAt: later(mine.prefsAt) };
}
/** Joins two separate histories. An erasure in one says nothing about the other, so neither side is left out. Keeps the mark in `mine`. */
export const combineWith = (mine: State, other: State): State => mergeChecked(mine, { ...other, resetAt: mine.resetAt });

const DAY_MS = 86400e3;
/** True when a mark could not have been made yet. A day's grace covers time zones set as clock changes and small drift. */
export const fromFuture = (s: State, now = Date.now()) => Math.max(s.resetAt, s.prefsAt) > now + DAY_MS;
/** Brings this device's own marks back from a clock that once ran ahead. */
export function settleMarks(s: State, now = Date.now()): State {
  const fix = (t: number) => (t > now + DAY_MS ? now : t);
  return fromFuture(s, now) ? { ...s, resetAt: fix(s.resetAt), prefsAt: fix(s.prefsAt) } : s;
}
export function changeSettings(s: State, change: Partial<Settings>): State {
  return { ...s, settings: { ...s.settings, ...change }, prefsAt: STUDY.some(k => k in change) ? later(s.prefsAt) : s.prefsAt };
}
/** What may leave the device: no unfinished test, look or backup date. */
export const toShared = (s: State): State => ({ ...s, active: null, backupAt: null, settings: { ...defaultSettings(), ...study(s.settings) } });
/** True when two copies hold the same shared content, whatever order it was written in. */
export function sameShared(a: State, b: State): boolean {
  const text = (s: State) => JSON.stringify({ ...toShared(s), updatedAt: 0 }, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => (x < y ? -1 : 1))) : v));
  return text(a) === text(b);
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

export interface Amount { facts: number; answers: number; mocks: number }
const sum = <T>(xs: T[], f: (x: T) => number) => xs.reduce((t, x) => t + f(x), 0);
/** What `before` holds and `after` does not, or null. Oldest tests falling off a full list are not counted. */
export function lost(before: State, after: State): Amount | null {
  const tests = new Set(after.mocks.map(m => m.id));
  const facts = Object.keys(before.facts).filter(k => !Object.hasOwn(after.facts, k)).length;
  const fewer = (a: Record<string, { n: number }>, b: Record<string, { n: number }>) => sum(Object.entries(a), ([k, x]) => Math.max(0, x.n - (Object.hasOwn(b, k) ? b[k]!.n : 0)));
  const answers = Math.max(fewer(before.days, after.days), fewer(before.questions, after.questions));
  const mocks = after.mocks.length >= MAX_MOCKS ? 0 : before.mocks.filter(m => !tests.has(m.id)).length;
  return facts || answers || mocks ? { facts, answers, mocks } : null;
}
/** True when there is no progress at all, not even a single answer. */
export const isBlank = (s: State) => !lost(s, newState());
/** When something was last studied, 0 for never. */
export const lastStudied = (s: State) => Math.max(0, ...Object.values(s.facts).flatMap(f => [f.m?.last ?? 0, f.learned ?? 0]), ...Object.values(s.questions).map(q => q.last), ...s.mocks.map(m => m.at));
/** The same text for the same progress, whatever the settings, marks and order. */
export function progressText({ facts, questions, days, mocks }: State): string {
  return JSON.stringify({ facts, questions, days, mocks }, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => (x < y ? -1 : 1))) : v));
}
/** Agreeing to an erase made on another device: takes its mark, so what is here from before it goes. */
export const acceptErase = (s: State, mark: number): State => (mark > s.resetAt ? mergeStates(s, { ...erase(s), resetAt: mark }) : s);
/** Says that an erase made here covers everything so far, wherever it was studied. What is on this device stays. */
export const renewErase = (s: State): State => ({ ...s, resetAt: later(s.resetAt) });
