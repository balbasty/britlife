import { useEffect, useState } from 'preact/hooks';
import { GOOGLE_CLIENT_ID } from '#config';
import { claimReply } from '../../boot';
import { PassphraseError, newLock, type Lock, type Locked } from '../backup';
import { NewerVersionError, StateError, acceptErase, combineWith, isBlank, lost, renewErase, summarise, type Amount, type State } from '../state';
import { store } from '../store';
import { readAccount, sameAccount, type Account } from './account';
import { TokenBox, beginSignIn, validClientId, type Reply, type Then } from './auth';
import { Drive, DriveError, revoke, type Trouble } from './drive';
import { findEarlier, openShut, type Search } from './earlier';
import { CannotKeep, EraseAhead, FutureCopy, NeedsChoice, NeedsPassphrase, OtherCopy, Unopened, deleteCopies, holdsCopy, openAside, setCopiesAside, syncOnce, type Plan } from './engine';
import { forgetKey, loadKey, saveKey } from './keys';

/** Optional sync through the app's hidden folder in the person's own Google Drive. */
export const available = validClientId(GOOGLE_CLIENT_ID);
export const CONFIG_KEY = 'life-in-the-uk:sync';
export const PERMISSIONS = 'https://myaccount.google.com/permissions';

const LAST_KEY = 'life-in-the-uk:last-copies';

interface Config {
  lastAt: number | null; locked: boolean;
  copies: string[]; // which Drive copies this device has already synced with
  account: Account | null; // for show, and to notice a different one. Stays on this device
}
type Doing = 'sync' | 'delete' | 'aside';
export type Ask = { kind: 'passphrase'; another: boolean } | { kind: 'choose'; found: 'none' | 'open'; hasKey: boolean } | { kind: 'account'; was: string | null; now: string | null } | { kind: 'erase'; here: boolean; mark: number; gone: Amount; bare?: boolean } // bare: no copy can be kept here
  | { kind: 'room'; doing: Doing; gone: Amount; spare: State[] } // progress only Drive has, which this device cannot set aside
  | { kind: 'shut'; doing: Doing; locked: number; damaged: number; files: string }; // about to be deleted, and cannot be opened
/** Looking for earlier progress. Kept apart from syncing, which it neither starts nor changes. */
export interface Find { busy: boolean; done: number; total: number; search: Search | null; problem: string | null; account: string | null; returned: boolean }
export interface Status {
  connected: boolean; lastAt: number | null; locked: boolean; busy: boolean; signedIn: boolean;
  ask: Ask | null; // a decision only the person can make
  problem: { text: string; startAgain?: boolean; repair?: boolean; newer?: boolean } | null;
  came: { facts: number; mocks: number; answers: number; email: string | null } | null; // what a device without progress got from its first sync
  stray: boolean; // Google answered a sign-in that this window did not start
  find: Find | null;
  aside: string[] | null; // files set aside in Drive that a new passphrase does not cover
  note: string | null;
  account: Account | null; // whose sign-in it is, or was last
  asked: boolean; // the last attempt came from a tap, so its outcome is worth showing on any page
}

const labels = (x: unknown): string[] => (Array.isArray(x) ? x.filter((c): c is string => typeof c === 'string').slice(0, 100) : []);
function readConfig(): Config | null {
  try {
    const x = JSON.parse(localStorage.getItem(CONFIG_KEY) ?? 'null') as Partial<Config> | null;
    return x && typeof x === 'object' ? { lastAt: typeof x.lastAt === 'number' && Number.isFinite(x.lastAt) ? x.lastAt : null, locked: x.locked === true, copies: labels(x.copies), account: readAccount(x.account?.name, x.account?.email) } : null;
  } catch { return null; }
}
let who: Account | null = null, looked = false, accepted = false, people = 0; // about the current sign-in: who, whether that is known, and whether the person agreed to combine
let config = available ? readConfig() : null, written = true; // whether the disk holds what `config` does
let status: Status = { connected: !!config, lastAt: config?.lastAt ?? null, locked: !!config?.locked, busy: false, signedIn: false, ask: null, problem: null, note: null, came: null, stray: false, find: null, aside: null, account: config?.account ?? null, asked: false };
const listeners = new Set<() => void>();
function set(change: Partial<Status>) { status = { ...status, ...change }; status.account = (status.signedIn && who) || config?.account || null; for (const fn of [...listeners]) fn(); }
function setConfig(c: Config | null) {
  config = c;
  try { if (c) localStorage.setItem(CONFIG_KEY, JSON.stringify(c)); else localStorage.removeItem(CONFIG_KEY); written = true; } catch { written = false; /* sync still works until the page closes */ }
  set({ connected: !!c, lastAt: c?.lastAt ?? null, locked: !!c?.locked });
}
export const syncStatus = () => status;
export function useSync(): Status {
  const [, tick] = useState(status);
  useEffect(() => { const on = () => tick(status); on(); listeners.add(on); return () => { listeners.delete(on); }; }, []);
  return status;
}

const token = new TokenBox(() => lapse());
function lapse() { token.drop(); who = null; looked = false; accepted = false; set({ signedIn: false }); }
let keys: Lock[] = [], remember = false, waiting: Locked | null = null, stop = new AbortController(), running: Promise<void> | null = null, timer: ReturnType<typeof setTimeout> | undefined;

const TROUBLE: Record<Trouble, string> = {
  'signed-out': 'Google’s permission has run out. Tap Sync to sign in again.',
  offline: 'Google Drive could not be reached. Your progress is safe on this device. Try again when you are online.',
  busy: 'Google Drive is busy just now. Your progress is safe on this device. Try again in a few minutes.',
  full: 'Your Google storage is full, so the copy in Drive was not updated. Your progress is safe on this device.',
  off: 'The Google Drive API is not switched on for this app’s Google project. The set-up guide in the project’s docs shows where.',
  gone: 'The copy in Drive disappeared part-way through. Try again.',
  large: 'The copy in Drive is larger than this app accepts, so it was left alone.',
  other: 'Google Drive gave an answer the app did not understand, so nothing was changed.',
};
function explain(e: unknown) {
  if (e instanceof NeedsPassphrase) { waiting = e.file; return set({ ask: { kind: 'passphrase', another: e.another } }); }
  if (e instanceof OtherCopy) return set({ ask: { kind: 'account', was: config?.account?.email ?? null, now: who?.email ?? null } });
  if (e instanceof EraseAhead) return set({ ask: { kind: 'erase', here: e.here, mark: e.mark, gone: e.gone } });
  if (e instanceof NeedsChoice) return set({ ask: { kind: 'choose', found: e.found, hasKey: keys.length > 0 } });
  if (e instanceof FutureCopy) return set({ problem: { text: 'The copy in Drive carries a date in the future, so nothing was changed. First check the date and time on this device, then sync again. If they are right, another device’s clock was ahead: Repair keeps the progress from both sides.', repair: true } });
  if (e instanceof DriveError) return set({ problem: { text: TROUBLE[e.kind], startAgain: e.kind === 'large' } });
  if (e instanceof NewerVersionError) return set({ problem: { text: 'Your progress in Drive was saved by a newer version of the app than this one, so it is safe there but not loaded here yet.', newer: true } });
  if (e instanceof PassphraseError) return set({ problem: { text: 'The copy in Drive no longer opens with this device’s key. It may be damaged, so it was left alone.', startAgain: true } });
  if (e instanceof StateError) return set({ problem: { text: 'The copy in Drive could not be read, so it was left alone. Your progress is safe on this device.', startAgain: true } });
  if (askFirst(e, 'sync')) return;
  if (stop.signal.aborted) return;
  set({ problem: { text: 'Something went wrong while syncing. Your progress is safe on this device.' } });
}
const drive = (signal = stop.signal) => new Drive(() => token.get(), lapse, signal);

/** One job at a time. Everything that talks to Drive goes through here. */
function job(work: (d: Drive) => Promise<void>): Promise<void> {
  if (running) return running;
  clearTimeout(timer);
  set({ busy: true, problem: null, ask: null, note: null, came: null, stray: false });
  const mine = stop.signal;
  running = work(drive()).catch(e => { if (!mine.aborted) explain(e); }).finally(() => { running = null; if (!config) lapse(); set({ busy: false }); });
  return running;
}
/** For something the person asked for: it waits its turn instead of being swallowed by a sync already under way. */
async function turn() { while (running) await running; }

/** What the person has agreed to lose, until the next sync or deletion has gone through. */
let letGo: State[] = [], agreed: string | null = null;
export function goWithout(states: State[]) { letGo.push(...states); }
const keepSafe = (states: State[]) => store.keepAll(states.filter(s => !letGo.some(g => !lost(s, g))), 'drive');
/** Nothing may leave Drive unseen or unkept without the person saying so. */
function askFirst(e: unknown, doing: Doing): boolean {
  if (e instanceof Unopened) set({ ask: { kind: 'shut', doing, locked: e.locked, damaged: e.damaged, files: e.files } });
  else if (e instanceof CannotKeep) {
    let all = e.spare[0]!;
    try { all = e.spare.reduce(combineWith); } catch { /* too much for one. The first will do to show */ }
    set({ ask: { kind: 'room', doing, gone: lost(all, store.state) ?? summarise(all), spare: e.spare } });
  } else return false;
  return true;
}
/** Answers to both questions. */
export async function goOnAnyway() {
  const { ask } = status;
  if (ask?.kind === 'room') goWithout(ask.spare); else if (ask?.kind === 'shut') agreed = ask.files; else return;
  await (ask.doing === 'sync' ? goOn() : ask.doing === 'delete' ? deleteCopy() : deleteAside());
}
export async function leaveInDrive() {
  const { ask } = status;
  if (ask?.kind === 'room' && ask.doing === 'sync') { broughtBack(Math.max(Date.now(), store.state.resetAt)); return goOn(); }
  agreed = null;
  set({ ask: null });
}

/** Finds out once per sign-in whose Drive this is, and tries again next time if that failed. Returns true or false when it can be compared with last time, null when it cannot. */
async function rightAccount(d: Drive): Promise<boolean | null> {
  if (!looked) { const n = people, found = await d.about(); if (n === people) { who = found; looked = !!found; } set({}); }
  return who && config?.account ? sameAccount(who, config.account) : null;
}
/** Labels of copies from before a sign-out. They name nobody, and let the app notice that someone else has signed in since. */
function lastCopies(): string[] { try { return labels(JSON.parse(localStorage.getItem(LAST_KEY) ?? '[]')); } catch { return []; } }
function keepLabels(x: string[]) { try { if (x.length) localStorage.setItem(LAST_KEY, JSON.stringify(x)); else localStorage.removeItem(LAST_KEY); } catch { /* then a change of account goes unnoticed after signing out */ } }

/**
 * Notes that the person has just brought progress back, or chosen to keep it. Until the next sync has succeeded, erases made
 * before then do not apply here. Kept on disk because signing in reloads the page.
 */
const REJOIN_KEY = 'life-in-the-uk:brought-back';
let rejoin: Plan['rejoin'] = null;
export function broughtBack(at = Date.now()) {
  rejoin = { at, mark: store.state.resetAt }; letGo = [];
  try { localStorage.setItem(REJOIN_KEY, JSON.stringify(rejoin)); } catch { /* until the page closes. After that, a sync asks */ }
}
function readRejoin(): Plan['rejoin'] {
  try { const x = JSON.parse(localStorage.getItem(REJOIN_KEY) ?? 'null') as { at?: unknown; mark?: unknown } | null; if (x && typeof x.at === 'number' && typeof x.mark === 'number') return { at: x.at, mark: x.mark }; } catch { /* as if there were none */ }
  return rejoin;
}

type How = { switchTo?: Lock | null; repair?: boolean };
let paused: How = {}; // what the sync that ran into an erase was asked to do
function syncJob(o: How = {}) {
  return job(async d => {
    const signal = stop.signal;
    if (store.status === 'newer') throw new NewerVersionError('newer');
    const kept = await loadKey();
    if (kept) { remember = true; addKey(kept, true); }
    if (o.switchTo) addKey(o.switchTo); // held from here on, in case the change is cut short after the file is written
    const right = await rightAccount(d);
    signal.throwIfAborted();
    if (right === false && !accepted) throw new OtherCopy();
    store.external(); // another tab may have moved on
    const bare = isBlank(store.state), first = !config?.lastAt;
    paused = o;
    const done = await syncOnce(d, {
      get: () => store.state,
      merge: change => { signal.throwIfAborted(); store.update(change, 'sync'); },
      keep: keepSafe,
    }, { rejoin: readRejoin(), locks: keys, expectLock: !!config?.locked, copies: config?.copies ?? [], expect: right || accepted ? [] : [...(config?.copies ?? []), ...lastCopies()], ...o });
    signal.throwIfAborted();
    keys = done.lock ? [done.lock] : [];
    setConfig({ lastAt: Date.now(), locked: !!done.lock, copies: done.copies, account: who ?? (accepted ? null : config?.account ?? null) });
    keepLabels([]);
    rejoin = null; paused = {}; letGo = [];
    try { localStorage.removeItem(REJOIN_KEY); } catch { /* it no longer matches anything */ }
    let note: string | null = done.first && !(bare && first) ? 'There was no copy in this Google account yet, so this device has made the first one.' : null;
    if (!done.lock || !remember) await forgetKey();
    else if (!(await saveKey(done.lock))) note = 'This browser would not remember the key, so it will ask for the passphrase again next time.';
    let aside: string[] = [];
    if (o.switchTo) try { aside = await openAside(d); } catch { note ??= 'Drive could not be checked for older copies without a passphrase.'; }
    signal.throwIfAborted();
    if (o.switchTo !== undefined) set({ aside: aside.length ? aside : null });
    set({ note, came: bare && (first || !isBlank(store.state)) ? { ...summarise(store.state), email: status.account?.email ?? null } : null });
  });
}
/** Newest first. More than one is held only while a change of passphrase is being finished. */
function addKey(l: Lock, last = false) {
  if (!keys.some(k => k.salt.join() === l.salt.join() && k.iterations === l.iterations)) keys = last ? [...keys, l] : [l, ...keys];
}

const UNSAVED = 'This browser is not saving your progress, and signing in leaves this page, which would lose it. Save a copy to a file below first.';
function leaveForGoogle(then: Then, choose = false) {
  if (store.status === 'full' || store.status === 'unavailable') store.update(x => x); // it may work by now
  if ((store.status === 'full' || store.status === 'unavailable') && !isBlank(store.state)) return set({ problem: { text: UNSAVED } });
  try {
    const url = beginSignIn({ clientId: GOOGLE_CLIENT_ID, redirectUri: location.origin + location.pathname.replace(/index\.html$/, ''), box: sessionStorage, route: location.hash, then, choose, hint: config?.account?.email, now: Date.now() });
    location.assign(url);
  } catch { set({ problem: { text: 'This browser is not letting the app start a sign-in, perhaps because of private browsing.' } }); }
}

/** Starts a sync from a tap: straight away while signed in, otherwise by way of Google. */
export function syncNow() { set({ asked: true }); if (token.get()) void syncJob(); else leaveForGoogle('sync'); }
export function connect(wantLock: boolean) {
  setConnecting(wantLock);
  leaveForGoogle('sync');
}
/** One tap: to Google, back to the same page, then sync. */
export function signIn() { if (config) syncNow(); else connect(false); }
/** Answers to “this looks like another account”. */
export function combineAccounts() { accepted = true; syncNow(); }
export function otherAccount() { lapse(); set({ ask: null }); leaveForGoogle('sync', true); }
/** Answers to “this would erase progress”. */
export async function keepProgress() {
  if (status.ask?.kind !== 'erase') return;
  broughtBack(Math.max(Date.now(), status.ask.mark));
  await goOn();
}
export async function eraseToo(anyway = false) {
  const { ask } = status;
  if (ask?.kind !== 'erase') return;
  if (ask.here) {
    if (anyway) goWithout([store.state]); else if (!store.setAside('elsewhere')) return set({ ask: { ...ask, bare: true } });
    store.update(s => acceptErase(s, ask.mark), 'elsewhere');
  } else store.update(renewErase); // the sync sets aside what goes from Drive, or asks
  await goOn();
}
async function goOn() { const how = paused; set({ ask: null, asked: true }); await turn(); if (token.get()) await syncJob(how); else leaveForGoogle('sync'); }

const NEXT_KEY = 'life-in-the-uk:sync-next';
/** The page is about to reload at the person's request, and should then go on to sync. */
export function syncAfterReload() { try { sessionStorage.setItem(NEXT_KEY, '1'); } catch { /* then they tap Sync again */ } }
function takeNext(): boolean { try { const on = sessionStorage.getItem(NEXT_KEY) === '1'; sessionStorage.removeItem(NEXT_KEY); return on; } catch { return false; } }

const setFind = (change: Partial<Find>) => set({ find: { busy: false, done: 0, total: 0, search: null, problem: null, account: null, returned: false, ...status.find, ...change } });
let seek = new AbortController();
function endSearch() { seek.abort(); seek = new AbortController(); }
/**
 * Looks through what Drive has, by way of Google if need be. Never merges, writes or syncs. Bringing something back uses what
 * was read here, so without sync the sign-in ends with the search.
 */
export async function findInDrive(o: { choose?: boolean; returned?: boolean } = {}): Promise<void> {
  if (status.find?.busy) return;
  if (!token.get() || o.choose) return leaveForGoogle('restore', o.choose);
  setFind({ busy: true, done: 0, total: 0, search: null, problem: null, returned: !!o.returned });
  const mine = seek.signal, d = drive(mine);
  try {
    const kept = await loadKey(), person = await d.about();
    mine.throwIfAborted();
    setFind({ account: person?.email ?? null });
    const search = await findEarlier(d, [...keys, ...(kept ? [kept] : [])], (done, total) => { if (!mine.aborted) setFind({ done, total }); });
    if (!mine.aborted) setFind({ busy: false, search });
  } catch (e) {
    if (mine.aborted) return; // cleared by whatever ended it
    setFind({ busy: false, problem: e instanceof DriveError ? (e.kind === 'signed-out' ? 'Google’s permission has run out. Tap the button to sign in again.' : TROUBLE[e.kind]) : 'Something went wrong while looking. Nothing was changed.' });
  } finally { if (!config && !running && !status.find?.busy) lapse(); }
}
/** Tries a passphrase on what is still locked. It is not kept, and sync does not learn of it. */
export async function openEarlier(phrase: string): Promise<string | null> {
  const search = status.find?.search;
  if (!search) return null;
  const opened = await openShut(search, phrase);
  if (!opened) return 'That passphrase does not open any of them.';
  if (status.find?.search === search) setFind({ search: opened });
  return null;
}
/** Drops the name and email, and whatever on screen came with them, for when progress is erased. */
export function forgetPerson() {
  endSearch(); people++;
  who = null; looked = !!token.get(); // not looked up again under this sign-in
  if (config) setConfig({ ...config, account: null }); else keepLabels([]);
  set({ find: null, came: null, stray: false, ask: status.ask?.kind === 'account' ? null : status.ask });
}
const WANT_LOCK = 'life-in-the-uk:want-lock';
function setConnecting(on: boolean) { try { if (on) sessionStorage.setItem(WANT_LOCK, '1'); else sessionStorage.removeItem(WANT_LOCK); } catch { /* sign-in will report it */ } }

/** After a finished session, if it can be done without asking anything. */
export function nudge() {
  if (!available || !config || status.ask) return;
  clearTimeout(timer);
  timer = setTimeout(() => { if (token.get() && config && !status.ask) { set({ asked: false }); void syncJob(); } }, 3000);
}

export async function enterPassphrase(phrase: string, keep: boolean): Promise<string | null> {
  if (!waiting) return null;
  const file = waiting, found = await file.lockFor(phrase);
  try { await file.open(found); } catch (e) { return e instanceof PassphraseError ? 'That passphrase does not open the copy in Drive.' : 'The copy opened, but it could not be read, so it was left alone.'; }
  if (waiting !== file || !config) return null; // disconnected meanwhile
  addKey(found); waiting = null; remember = keep;
  if (keep) await saveKey(found); else await forgetKey();
  setConfig({ ...config, locked: true });
  set({ ask: null });
  syncNow();
  return null;
}
const LAPSED = 'Google’s permission has run out, so nothing was changed. Close this, sync, then try again.';
/** Turns locking on, or changes the passphrase. Returns what to tell the person if it could not even start. */
export async function lockWith(phrase: string, keep: boolean): Promise<string | null> {
  const l = await newLock(phrase);
  await turn();
  if (!config || !token.get()) return LAPSED;
  remember = keep;
  if (!keep) await forgetKey();
  await turn();
  await syncJob({ switchTo: l });
  return null;
}
export async function relock() { await turn(); const l = keys[0] ?? (await loadKey()); await turn(); if (l && token.get()) await syncJob({ switchTo: l }); else syncNow(); }
export async function unlock() { await turn(); if (token.get()) await syncJob({ switchTo: null }); else syncNow(); }
/** Rewrites a copy that carries impossible dates, keeping what is in it. */
export async function repair() { await turn(); if (token.get()) await syncJob({ repair: true }); else syncNow(); }

function forgetAll(keep: string[] | null) {
  halt(); people++;
  keys = []; letGo = []; agreed = null; remember = false; waiting = null;
  if (keep) keepLabels(keep); // null when another tab has seen to it
  setConfig(null);
  void forgetKey();
  set({ ask: null, problem: null, note: null, came: null, stray: false, find: null, aside: null });
}
/** Ends the sign-in and everything under way with it. */
function halt() { stop.abort(); stop = new AbortController(); endSearch(); clearTimeout(timer); lapse(); }
/** Signs out here: forgets token, key, name and email. The copy in Drive stays. */
export function disconnect() { forgetAll([...new Set([...(config?.copies ?? []), ...lastCopies()])]); }

const UNTOUCHED: Partial<Record<Trouble, string>> = {
  'signed-out': 'Google’s permission has run out, so nothing was deleted. Try again to sign in.',
  offline: 'Google Drive could not be reached, so nothing was deleted. Try again when you are online.',
  busy: 'Google Drive is busy just now, so nothing was deleted. Try again in a few minutes.',
};
function untouched(e: unknown) {
  if (!(e instanceof DriveError)) throw e;
  set({ problem: { text: UNTOUCHED[e.kind] ?? 'Not everything in Drive could be read, so nothing was deleted. Try again later.' } });
}
/** Deletes files once what is in them is safe on this device, or the person has agreed to lose it. Returns whether they are gone. */
async function removeFrom(d: Drive, doing: Doing, only?: string[]): Promise<boolean> {
  const mine = await loadKey();
  let begun = false;
  try { await deleteCopies(d, [...keys, ...(mine ? [mine] : [])], { keep: keepSafe, agreed, only, begin: () => { begun = true; } }); } catch (e) {
    if (askFirst(e, doing)) return false;
    if (begun) throw e;
    untouched(e);
    return false;
  }
  letGo = []; agreed = null;
  return true;
}
/** Deletes the copy, ends the app's access and turns sync off here. Goes by way of Google if the sign-in has lapsed. */
export async function deleteCopy() {
  if (running) { stop.abort(); stop = new AbortController(); await turn(); }
  if (!token.get()) return leaveForGoogle('delete');
  await job(async d => {
    const right = await rightAccount(d), known = [...(config?.copies ?? []), ...lastCopies()];
    let mine = right !== false;
    if (right === null && known.length) try { mine = await holdsCopy(d, known); } catch (e) { return untouched(e); }
    if (!mine) return set({ problem: { text: 'This Google account is not the one this device was syncing with, or its copy could not be recognised, so nothing was deleted. Sign in with the account you used before and try again.' } });
    if (!(await removeFrom(d, 'delete'))) return;
    const t = token.get(), ended = t ? await revoke(t) : false;
    forgetAll([]);
    set({ note: ended ? 'The copy in Google Drive is deleted and the app’s access has ended.' : 'The copy in Google Drive is deleted. The app’s access could not be ended from here, but you can do it in your Google account.' });
  });
}
/** After a passphrase was added: the files set aside earlier, which it does not lock. */
export function keepAside() { set({ aside: null }); }
export async function deleteAside() {
  const ids = status.aside;
  if (!ids) return;
  await turn();
  if (!token.get()) return set({ problem: { text: 'Google’s permission has run out, so nothing was deleted. Sync, then try again.' } });
  await job(async d => { if (await removeFrom(d, 'aside', ids)) set({ aside: null, note: 'The older copies without a passphrase are deleted from Drive.' }); });
}
/** For a copy that cannot be opened: set it aside in Drive, then upload what this device has. */
export async function startAgain() {
  await turn();
  if (!token.get()) return syncNow();
  let gone = false;
  await job(async d => { await setCopiesAside(d); waiting = null; keys = []; remember = false; await forgetKey(); accepted = true; gone = true; });
  await turn();
  if (gone && config) await syncJob();
}

const REPLY: Record<Extract<Reply, { kind: 'failed' }>['reason'], string> = {
  denied: 'You did not give access, so nothing was synced or deleted. That’s fine: everything else works without it.',
  scope: 'Google did not grant access to the app’s hidden folder, so nothing was synced. If you try again, leave that box ticked.',
  mismatch: 'That sign-in could not be matched to this device, so it was ignored. Please try again.',
  other: 'Google could not complete the sign-in. Please try again.',
};
/** Picks up where the person left off before going to Google. Call once, after the first render. */
export function resume() {
  const r = claimReply(), next = takeNext();
  if (!available) return;
  if (!r) { if (next && config) { set({ asked: true }); leaveForGoogle('sync'); } return; }
  if (r.kind === 'stray') return set({ stray: true });
  let wantLock = false;
  try { wantLock = sessionStorage.getItem(WANT_LOCK) === '1'; } catch { /* then no */ }
  setConnecting(false);
  set({ asked: true });
  if (r.kind === 'failed') return set({ problem: { text: REPLY[r.reason] } });
  token.set(r.token, r.expiresAt);
  set({ signedIn: !!token.get() });
  if (r.then === 'restore') return void findInDrive({ returned: true });
  if (r.then === 'delete') return void deleteCopy();
  if (!config) setConfig({ lastAt: null, locked: wantLock, copies: [], account: null });
  void syncJob();
}
/** Takes in what another tab has made of the settings. A sign-in does not outlive signing out, or a change of account. */
function recheck() {
  const next = readConfig(), email = (c: Config | null) => c?.account?.email.toLowerCase() ?? '';
  if (!next) { if (config) forgetAll(null); return; }
  if (config && email(config) !== email(next)) { halt(); set({ ask: null, problem: null, came: null, find: null }); }
  config = next;
  set({ connected: true, lastAt: next.lastAt, locked: next.locked });
}
if (available && typeof window !== 'undefined') {
  addEventListener('storage', e => { if (e.key === CONFIG_KEY || e.key === null) recheck(); });
  // A page that was asleep, or kept while the person was elsewhere, hears of no change.
  const back = () => { if (written) recheck(); };
  addEventListener('pageshow', e => { if (e.persisted) back(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') back(); });
}
