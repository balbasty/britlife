import { useEffect, useState } from 'preact/hooks';
import { GOOGLE_CLIENT_ID } from '#config';
import { claimReply } from '../../boot';
import { PassphraseError, newLock, type Lock, type Locked } from '../backup';
import { NewerVersionError, StateError } from '../state';
import { store } from '../store';
import { readAccount, sameAccount, type Account } from './account';
import { TokenBox, beginSignIn, validClientId, type Reply, type Then } from './auth';
import { Drive, DriveError, revoke, type Trouble } from './drive';
import { FutureCopy, NeedsChoice, NeedsPassphrase, OtherCopy, deleteCopies, holdsCopy, syncOnce } from './engine';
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
export type Ask = { kind: 'passphrase'; another: boolean } | { kind: 'choose'; found: 'none' | 'open'; hasKey: boolean } | { kind: 'account'; was: string | null; now: string | null };
export interface Status {
  connected: boolean; lastAt: number | null; locked: boolean; busy: boolean; signedIn: boolean;
  ask: Ask | null; // a decision only the person can make
  problem: { text: string; startAgain?: boolean; repair?: boolean } | null;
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
let who: Account | null = null, looked = false, accepted = false; // about the current sign-in: who, whether that was asked, and whether the person agreed to combine
let config = available ? readConfig() : null;
let status: Status = { connected: !!config, lastAt: config?.lastAt ?? null, locked: !!config?.locked, busy: false, signedIn: false, ask: null, problem: null, note: null, account: config?.account ?? null, asked: false };
const listeners = new Set<() => void>();
function set(change: Partial<Status>) { status = { ...status, ...change }; status.account = (status.signedIn && who) || config?.account || null; for (const fn of [...listeners]) fn(); }
function setConfig(c: Config | null) {
  config = c;
  try { if (c) localStorage.setItem(CONFIG_KEY, JSON.stringify(c)); else localStorage.removeItem(CONFIG_KEY); } catch { /* sync still works until the page closes */ }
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
  if (e instanceof NeedsChoice) return set({ ask: { kind: 'choose', found: e.found, hasKey: keys.length > 0 } });
  if (e instanceof FutureCopy) return set({ problem: { text: 'The copy in Drive carries a date in the future, so nothing was changed. First check the date and time on this device, then sync again. If they are right, another device’s clock was ahead: Repair keeps the progress from both sides.', repair: true } });
  if (e instanceof DriveError) return set({ problem: { text: TROUBLE[e.kind], startAgain: e.kind === 'large' } });
  if (e instanceof NewerVersionError) return set({ problem: { text: 'The copy in Drive was saved by a newer version of the app, so it was left alone. Reload the page to update, then sync again.' } });
  if (e instanceof PassphraseError) return set({ problem: { text: 'The copy in Drive no longer opens with this device’s key. It may be damaged, so it was left alone.', startAgain: true } });
  if (e instanceof StateError) return set({ problem: { text: 'The copy in Drive could not be read, so it was left alone. Your progress is safe on this device.', startAgain: true } });
  if (stop.signal.aborted) return;
  set({ problem: { text: 'Something went wrong while syncing. Your progress is safe on this device.' } });
}
const drive = () => new Drive(() => token.get(), lapse, stop.signal);

/** One job at a time. Everything that talks to Drive goes through here. */
function job(work: (d: Drive) => Promise<void>): Promise<void> {
  if (running) return running;
  clearTimeout(timer);
  set({ busy: true, problem: null, ask: null, note: null });
  const mine = stop.signal;
  running = work(drive()).catch(e => { if (!mine.aborted) explain(e); }).finally(() => { running = null; set({ busy: false }); });
  return running;
}
/** For something the person asked for: it waits its turn instead of being swallowed by a sync already under way. */
async function turn() { while (running) await running; }

/** Finds out once per sign-in whose Drive this is. Returns true or false when it can be compared with last time, null when it cannot. */
async function rightAccount(d: Drive): Promise<boolean | null> {
  if (!looked) { who = await d.about(); looked = true; set({}); }
  return who && config?.account ? sameAccount(who, config.account) : null;
}
/** Labels of copies from before a sign-out. They name nobody, and let the app notice that someone else has signed in since. */
function lastCopies(): string[] { try { return labels(JSON.parse(localStorage.getItem(LAST_KEY) ?? '[]')); } catch { return []; } }
function keepLabels(x: string[]) { try { if (x.length) localStorage.setItem(LAST_KEY, JSON.stringify(x)); else localStorage.removeItem(LAST_KEY); } catch { /* then a change of account goes unnoticed after signing out */ } }

function syncJob(o: { switchTo?: Lock | null; repair?: boolean } = {}) {
  return job(async d => {
    const signal = stop.signal;
    if (store.status === 'newer') throw new NewerVersionError('newer');
    const kept = await loadKey();
    if (kept) { remember = true; addKey(kept, true); }
    if (o.switchTo) addKey(o.switchTo); // held from here on, in case the change is cut short after the file is written
    const right = await rightAccount(d);
    signal.throwIfAborted();
    if (right === false && !accepted) throw new OtherCopy();
    const done = await syncOnce(d, {
      get: () => store.state,
      merge: change => { signal.throwIfAborted(); store.update(change); },
    }, { locks: keys, expectLock: !!config?.locked, copies: config?.copies ?? [], expect: right || accepted ? [] : [...(config?.copies ?? []), ...lastCopies()], ...o });
    signal.throwIfAborted();
    keys = done.lock ? [done.lock] : [];
    setConfig({ lastAt: Date.now(), locked: !!done.lock, copies: done.copies, account: who ?? (accepted ? null : config?.account ?? null) });
    keepLabels([]);
    let note: string | null = done.first ? 'There was no copy in this Google account yet, so this device has made the first one.' : null;
    if (!done.lock || !remember) await forgetKey();
    else if (!(await saveKey(done.lock))) note = 'This browser would not remember the key, so it will ask for the passphrase again next time.';
    signal.throwIfAborted();
    set({ note });
  });
}
/** Newest first. More than one is held only while a change of passphrase is being finished. */
function addKey(l: Lock, last = false) {
  if (!keys.some(k => k.salt.join() === l.salt.join() && k.iterations === l.iterations)) keys = last ? [...keys, l] : [l, ...keys];
}

function leaveForGoogle(then: Then, choose = false) {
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
/** Drops the name and email, for when progress is erased. */
export function forgetPerson() { who = null; if (config) setConfig({ ...config, account: null }); else keepLabels([]); }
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
  stop.abort(); stop = new AbortController();
  clearTimeout(timer);
  lapse(); keys = []; remember = false; waiting = null;
  if (keep) keepLabels(keep); // null when another tab has seen to it
  setConfig(null);
  void forgetKey();
  set({ signedIn: false, ask: null, problem: null, note: null });
}
/** Signs out here: forgets token, key, name and email. The copy in Drive stays. */
export function disconnect() { forgetAll([...new Set([...(config?.copies ?? []), ...lastCopies()])]); }

/** Deletes the copy, ends the app's access and turns sync off here. Goes by way of Google if the sign-in has lapsed. */
export async function deleteCopy() {
  if (running) { stop.abort(); stop = new AbortController(); await turn(); }
  if (!token.get()) return leaveForGoogle('delete');
  await job(async d => {
    const right = await rightAccount(d), known = [...(config?.copies ?? []), ...lastCopies()];
    if (right === false || (right === null && known.length && !(await holdsCopy(d, known))))
      return set({ problem: { text: 'This Google account is not the one this device was syncing with, or its copy could not be recognised, so nothing was deleted. Sign in with the account you used before and try again.' } });
    await deleteCopies(d);
    const t = token.get(), ended = t ? await revoke(t) : false;
    forgetAll([]);
    set({ note: ended ? 'The copy in Google Drive is deleted and the app’s access has ended.' : 'The copy in Google Drive is deleted. The app’s access could not be ended from here, but you can do it in your Google account.' });
  });
}
/** For a copy that cannot be opened: remove it, then upload what this device has. */
export async function startAgain() {
  await turn();
  if (!token.get()) return syncNow();
  let gone = false;
  await job(async d => { await deleteCopies(d); waiting = null; keys = []; remember = false; await forgetKey(); accepted = true; gone = true; });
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
  const r = claimReply();
  if (!available || !r) return;
  let wantLock = false;
  try { wantLock = sessionStorage.getItem(WANT_LOCK) === '1'; } catch { /* then no */ }
  setConnecting(false);
  set({ asked: true });
  if (r.kind === 'failed') return set({ problem: { text: REPLY[r.reason] } });
  token.set(r.token, r.expiresAt);
  set({ signedIn: !!token.get() });
  if (r.then === 'delete') return void deleteCopy();
  if (!config) setConfig({ lastAt: null, locked: wantLock, copies: [], account: null });
  void syncJob();
}
if (available && typeof window !== 'undefined') addEventListener('storage', e => { // another tab connected, synced or disconnected
  if (e.key !== CONFIG_KEY && e.key !== null) return;
  const next = readConfig();
  if (!next && config) forgetAll(null);
  else if (next) { config = next; set({ connected: true, lastAt: next.lastAt, locked: next.locked }); }
});
