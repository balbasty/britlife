import { exportState, openFile, type Lock, type Locked, type Opened } from '../backup';
import { MAX_FILE, combineWith, fromFuture, isEmpty, lastStudied, lost, mergeChecked, sameShared, settleMarks, toShared, type Amount, type State } from '../state';
import { DriveError, type Drive, type RemoteFile } from './drive';

/** Sync cannot go on without a decision by the person. `another`: some of the copy did open, but a second file needs its own phrase. */
export class NeedsPassphrase extends Error { constructor(readonly file: Locked, readonly another: boolean) { super('passphrase needed'); } }
/** This device expects the copy in Drive to be locked, and it is not (or there is none yet and no key to lock it with). */
export class NeedsChoice extends Error { constructor(readonly found: 'none' | 'open') { super('lock or not'); } }
/** The copy carries dates that lie ahead: this device's clock is slow, or another's was fast. */
export class FutureCopy extends Error { constructor() { super('dates ahead'); } }

/** Nothing here matches the copies this device knows, so it may be another person's Drive. Nothing has been read further or changed. */
export class OtherCopy extends Error { constructor() { super('another copy'); } }

/** Following an erase would remove progress: from this device (`here`) for one made elsewhere, or from Drive for one made here, when things were studied since. Nothing has been changed. */
export class EraseAhead extends Error { constructor(readonly here: boolean, readonly mark: number, readonly gone: Amount) { super('erase ahead'); } }

/** `keep` sets aside, on this device, what a copy in Drive holds and the result will not. */
export interface Local { get: () => State; merge: (change: (s: State) => State) => void; keep?: (s: State) => void }
export interface Plan {
  locks: Lock[]; // every key this device has, newest first
  expectLock: boolean; // whether it believes the Drive copy is locked
  copies: string[]; // the copies it has synced with before
  /** Labels of which one must be found before progress is combined. Left empty once it is clear that the account is the right one. */
  expect?: string[];
  /** Set when the person has just chosen how the copy should be kept from now on: a new key, or null for none. */
  switchTo?: Lock | null;
  /** Set when the person has asked to set right a copy with dates that lie ahead. */
  repair?: boolean;
  /** Set when the person has just brought progress back, or chosen to keep it: erases up to `at` no longer count, unless this device was erased again since (its mark is then no longer `mark`). */
  rejoin?: { at: number; mark: number } | null;
}
export interface Done { lock: Lock | null; copies: string[]; first: boolean }

/** Files that share an origin, and so a common history. */
interface Line { ids: string[]; state: State }
const meet = (a: string[], b: string[]) => a.some(x => b.includes(x));
const newId = () => crypto.randomUUID().replaceAll('-', '');

function group(files: Line[]): Line[] {
  let lines: Line[] = [];
  for (const f of files) {
    const kin = lines.filter(l => meet(l.ids, f.ids));
    lines = [...lines.filter(l => !kin.includes(l)), { ids: [...new Set([...kin.flatMap(l => l.ids), ...f.ids])], state: kin.reduce((s, l) => mergeChecked(s, l.state), f.state) }];
  }
  return lines;
}

/** Refuses to let an erase take away what the person has not agreed to lose. */
function heed(mine: State, lines: Line[], known: string[], after: State) {
  const here = lost(mine, after);
  if (here) throw new EraseAhead(true, after.resetAt, here);
  for (const l of lines) if (meet(l.ids, known) && l.state.resetAt < mine.resetAt && lastStudied(l.state) > mine.resetAt) {
    const there = lost(l.state, after);
    if (there) throw new EraseAhead(false, mine.resetAt, there);
  }
}
/** Someone who has just brought progress back joins like a new device, so that no earlier erase applies, whichever side made it. */
const knownFor = (mine: State, lines: Line[], { rejoin, copies }: Plan) => (rejoin && rejoin.mark === mine.resetAt && lines.every(l => l.state.resetAt <= rejoin.at) ? [] : copies);

/**
 * Joins this device's progress with what is in Drive. An erase counts only within a shared history: if this device has never
 * synced with a copy, neither side's old erase may remove the other's progress. Then the copy's mark is adopted, not this
 * device's, or devices that already know the copy would take it for a new erase. Where two copies had different marks, only
 * the origin with the later one is kept, so that devices from the other join afresh instead of losing what they have.
 */
export function joinCopies(mine: State, lines: Line[], known: string[]): { state: State; ids: string[] } {
  const own = lines.filter(l => meet(l.ids, known)), others = lines.filter(l => !own.includes(l));
  let state = own.reduce((s, l) => mergeChecked(s, l.state), settleMarks(mine));
  const ownMark = state.resetAt;
  if (!lines.length) return { state, ids: [] };
  const mark = Math.max(...(own.length ? [ownMark] : []), ...others.map(l => l.state.resetAt));
  state = others.reduce((s, l) => combineWith(s, l.state), { ...state, resetAt: mark });
  return { state, ids: lines.filter(l => (own.includes(l) ? ownMark : l.state.resetAt) === mark).flatMap(l => l.ids) };
}

const signature = (files: RemoteFile[]) => files.map(f => `${f.id}:${f.sum}`).join();

/**
 * Reads every copy, merges them here, then writes one back.
 *
 * Nothing is written, here or there, until every copy in Drive has been read, opened and checked. Drive cannot refuse
 * a write made over someone else's, so the list is compared again just before writing. In the instant that remains,
 * another device's write can be overtaken; its progress is still on that device and returns the next time it syncs.
 */
export async function syncOnce(drive: Drive, local: Local, plan: Plan): Promise<Done> {
  const known = [...plan.locks, ...(plan.switchTo ? [plan.switchTo] : [])];
  for (let round = 0; ; round++) {
    const files = await drive.list(), opened: Opened[] = [], found: Line[] = [], seals = new Set<string>();
    let gone = false, latest: Lock | null = null;
    if (files.some(f => f.size > MAX_FILE)) throw new DriveError('large');
    for (const f of files) {
      let text: string;
      try { text = await drive.read(f.id); } catch (e) { if (e instanceof DriveError && e.kind === 'gone') { gone = true; break; } throw e; }
      opened.push(openFile(text));
    }
    if (gone) { if (round < 3) continue; throw new DriveError('busy'); }
    if (plan.expect?.length && !isEmpty(local.get()) && !opened.some(o => meet(o.copies, plan.expect!))) throw new OtherCopy();
    for (const o of opened) {
      if (!o.locked) { seals.add(''); found.push({ ids: o.copies, state: o.state }); continue; }
      const key = known.find(l => o.fits(l));
      if (!key) throw new NeedsPassphrase(o, latest !== null);
      seals.add(o.seal); latest = key; // files come oldest first, so the last one shows the latest choice
      found.push({ ids: o.copies, state: await o.open(key) });
    }

    if (found.some(f => fromFuture(f.state)) && !plan.repair) throw new FutureCopy();
    // A repaired copy counts as a new one: every device then joins it afresh, and nobody's progress is taken for erased.
    const lines = group(plan.repair ? found.map(f => ({ ids: [], state: fromFuture(f.state) ? { ...f.state, resetAt: 0, prefsAt: 0 } : f.state })) : found);

    // A mix of files means a change of passphrase was cut short. Any locked file means the copy is meant to be locked.
    const choosing = plan.switchTo !== undefined;
    if (!choosing && !latest && plan.expectLock && (files.length || !plan.locks.length)) throw new NeedsChoice(files.length ? 'open' : 'none');
    const lock = choosing ? plan.switchTo! : latest ?? (!files.length && plan.expectLock ? plan.locks[0]! : null);

    let ids: string[] = [];
    local.merge(mine => {
      const labels = knownFor(mine, lines, plan), joined = joinCopies(mine, lines, labels);
      heed(mine, lines, labels, joined.state);
      ids = joined.ids;
      return joined.state;
    });
    const copies = ids.length ? ids.slice(-20) : [newId()], snapshot = toShared(local.get());
    if (files.length === 1 && !choosing && !plan.repair && ids.length && sameShared(snapshot, found[0]!.state)) return { lock, copies, first: false };

    const text = await exportState(snapshot, lock, copies);
    if (text.length > MAX_FILE) throw new DriveError('large');
    if (local.keep) for (const f of found) if (lost(f.state, snapshot)) local.keep(f.state);
    if (signature(await drive.list()) !== signature(files)) { if (round < 3) continue; throw new DriveError('busy'); }

    // A new key gets a new file: Drive keeps earlier versions of a file, and those would still be readable with the old key or none.
    const fresh = !files.length || seals.size > 1 || plan.repair || (choosing && lock !== null);
    let kept: string;
    if (fresh) kept = await drive.create(text);
    else {
      kept = files[0]!.id;
      try { await drive.update(kept, text); } catch (e) { if (e instanceof DriveError && e.kind === 'gone' && round < 3) continue; throw e; }
    }
    for (const f of files) if (f.id !== kept) await drive.remove(f.id); // their content is in the copy just written
    return { lock, copies, first: !files.length };
  }
}

/** Whether this Drive holds a copy with one of these labels. Files that cannot be read count as no. */
export async function holdsCopy(drive: Drive, labels: string[]): Promise<boolean> {
  for (const f of await drive.list()) {
    if (f.size > MAX_FILE) continue;
    const text = await drive.read(f.id);
    try { if (meet(openFile(text).copies, labels)) return true; } catch { /* not readable, so not known */ }
  }
  return false;
}
export async function deleteCopies(drive: Drive): Promise<void> {
  for (const f of await drive.list(true)) await drive.remove(f.id);
}
/** Before a deletion: hands over whatever can be opened, so that progress only Drive has is not lost with it. */
export async function readAll(drive: Drive, locks: Lock[]): Promise<State[]> {
  const out: State[] = [];
  for (const f of await drive.list()) {
    if (f.size > MAX_FILE) continue;
    const text = await drive.read(f.id);
    try { const o = openFile(text), key = o.locked && locks.find(l => o.fits(l)); if (!o.locked) out.push(o.state); else if (key) out.push(await o.open(key)); } catch { /* it cannot be opened here */ }
  }
  return out;
}
/** Makes way for a new copy without deleting the old one. */
export async function setCopiesAside(drive: Drive): Promise<void> {
  for (const f of await drive.list()) await drive.setAside(f.id);
}
