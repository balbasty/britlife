import { useEffect, useState } from 'preact/hooks';
import { NewerVersionError, combineWith, isBlank, lost, mergeChecked, newState, parseState, progressText, type State } from './state';

export const KEY = 'life-in-the-uk:state';
export const RESCUE_KEY = 'life-in-the-uk:unreadable';
const RESCUES = [RESCUE_KEY, ...[2, 3, 4, 5].map(n => `${RESCUE_KEY}-${n}`)];
const KEPT = [1, 2, 3].map(n => `life-in-the-uk:kept-${n}`);
export type SaveStatus = 'ok' | 'unavailable' | 'full' | 'newer';

/** Why a copy of the progress was set aside on this device. */
export const WHYS = ['change', 'erase', 'sync', 'elsewhere', 'file', 'restore', 'drive', 'rescue'] as const;
export type Why = (typeof WHYS)[number];
export interface Kept { slot: string; at: number; why: Why; state: State }
const quota = (e: unknown) => e instanceof DOMException && /quota/i.test(e.name);

/**
 * Holds the state and mirrors it to localStorage. Every update first adopts whatever another tab has written, applies
 * the change to that, and writes back synchronously, so two open tabs add to each other instead of overwriting.
 *
 * Whatever a change would drop is first set aside under a key of its own, so that it can be brought back.
 */
export class Store {
  state: State;
  status: SaveStatus = 'ok';
  rescued = false;
  refused = false; // the last change would have left something unreadable, so it was not made
  private raw: string | null = null; // last text known to be on disk
  private listeners = new Set<() => void>();

  constructor(private disk: () => Storage) {
    this.state = newState();
    this.pull();
  }

  /** Returns false when the text cannot be used and could not be kept aside either, so it must not be written over. */
  private adopt(raw: string, unsaved: boolean): boolean {
    try {
      const disk = parseState(JSON.parse(raw));
      if (unsaved) { // both hold something the other lacks. If the disk could not be read until now, the two never met
        const both = this.raw === null ? { ...combineWith(disk, this.state), active: disk.active ?? this.state.active } : mergeChecked(this.state, disk);
        for (const s of [this.state, disk]) if (lost(s, both)) this.keep(s, 'change');
        this.state = both;
      } else this.state = disk;
      this.raw = raw;
      return true;
    } catch (e) {
      if (e instanceof NewerVersionError) { this.status = 'newer'; return false; }
      if (this.raw === null) this.rescued = true;
      return this.rescue(raw);
    }
  }
  /** Never writes over an earlier rescue. */
  private rescue(raw: string): boolean {
    try {
      const d = this.disk(), held = RESCUES.map(k => d.getItem(k));
      if (held.includes(raw)) return true;
      const free = RESCUES[held.indexOf(null)];
      if (!free) return false;
      try { d.setItem(free, raw); } catch { // no room for it twice, so move it
        d.removeItem(KEY);
        try { d.setItem(free, raw); } catch { d.setItem(KEY, raw); return false; }
      }
      return true;
    } catch { return false; }
  }

  /** Takes in what is on disk. Returns false when writing now would lose what is there. */
  private pull(): boolean {
    if (this.status === 'newer') return false;
    let raw: string | null;
    try { raw = this.disk().getItem(KEY); } catch { this.status = 'unavailable'; return false; }
    if (raw === null || raw === this.raw) return true;
    if (this.adopt(raw, this.status !== 'ok')) return true;
    if (this.status === 'ok') this.status = 'unavailable';
    return false;
  }

  /** `why` names a change that may drop progress. Returns false only if it did and nothing could be set aside. */
  update(change: (s: State) => State, why: Why = 'change'): boolean {
    const safe = this.pull(), was = this.state, next = { ...change(was), updatedAt: Date.now() };
    try { parseState(next); this.refused = false; } catch { this.refused = true; this.state = { ...this.state }; this.emit(); return true; } // what is saved stays readable
    const drops = !isBlank(was) && (why === 'file' || why === 'restore' || !!lost(was, next)), kept = !drops || this.keep(was, why);
    this.state = next;
    if (safe) this.write(JSON.stringify(next));
    this.emit();
    return kept && (!drops || this.holds(was)); // it may have had to give way
  }
  /** The progress itself comes before any copy set aside: those give way when room runs out, and return if that did not help. */
  private write(raw: string): void {
    const gone: [string, string][] = [];
    for (;;) {
      try { this.disk().setItem(KEY, raw); this.raw = raw; this.status = 'ok'; return; } catch (e) {
        const old = quota(e) ? this.leastNeeded() : undefined;
        if (old) try { const d = this.disk(); gone.push([old.slot, d.getItem(old.slot)!]); d.removeItem(old.slot); continue; } catch { /* then as if there were none */ }
        this.status = quota(e) ? 'full' : 'unavailable';
        for (const [k, v] of gone) try { this.disk().setItem(k, v); } catch { /* no room after all */ }
        return;
      }
    }
  }

  /** What is set aside on this device, newest first, including text that could not be read at the time but can be now. */
  copies(): Kept[] {
    const out: Kept[] = [];
    for (const slot of [...KEPT, ...RESCUES]) try {
      const raw = this.disk().getItem(slot);
      if (raw === null) continue;
      const x: unknown = JSON.parse(raw);
      if (RESCUES.includes(slot)) { const state = parseState(x); out.push({ slot, at: state.updatedAt, why: 'rescue', state }); continue; }
      const { at, why, state } = x as Partial<Kept>;
      if (typeof at === 'number' && Number.isFinite(at)) out.push({ slot, at, why: WHYS.includes(why!) ? why! : 'change', state: parseState(state) });
    } catch { /* not readable by this version */ }
    return out.filter(k => !isBlank(k.state)).sort((a, b) => b.at - a.at);
  }
  /** One whose content another copy also holds, otherwise the oldest. */
  private leastNeeded(also: State[] = []): Kept | undefined {
    const all = this.copies().filter(k => KEPT.includes(k.slot)).reverse();
    return all.find(k => [...all.filter(o => o !== k).map(o => o.state), ...also].some(s => !lost(k.state, s))) ?? all[0];
  }
  private holds(state: State): boolean { const text = progressText(state); return this.copies().some(k => progressText(k.state) === text); }
  /** Sets a state aside. The last three different ones stay. Returns whether it is safe. */
  keep(state: State, why: Why): boolean {
    if (isBlank(state)) return true;
    try {
      const d = this.disk();
      if (this.holds(state) || (why === 'drive' && this.copies().some(k => !lost(state, k.state)))) return true;
      const slot = KEPT.find(k => d.getItem(k) === null) ?? this.leastNeeded([state])?.slot;
      if (!slot) return false; // full of copies only a newer version can read
      d.setItem(slot, JSON.stringify({ at: Date.now(), why, state }));
      return true;
    } catch { return false; }
  }
  /** Before a change that promises a way back: sets aside what is here now, and says whether that worked. */
  setAside(why: Why): boolean { this.external(); return isBlank(this.state) || (this.keep(this.state, why) && this.holds(this.state)); }
  /** Whether this would still be on the device after the page closes, as the progress itself or in a copy set aside. */
  private safe(s: State): boolean { return isBlank(s) || (this.status === 'ok' && !lost(s, this.state)) || this.copies().some(k => !lost(s, k.state)); }
  /** Sets aside whatever is not safe yet, as one copy so that they do not push each other out. Returns what could not be kept. */
  keepAll(states: State[], why: Why): State[] {
    this.external();
    const need = states.filter(s => !this.safe(s));
    if (!need.length) return [];
    try { this.keep(need.reduce(combineWith), why); } catch { for (const s of need) this.keep(s, why); } // too much for one
    return states.filter(s => !this.safe(s)); // all of them: keeping one can push out another
  }
  /** For good: what was set aside goes too. */
  dropCopies(): void { for (const k of [...KEPT, ...RESCUES]) try { this.disk().removeItem(k); } catch { /* nothing there to reach */ } this.rescued = false; this.state = { ...this.state }; this.emit(); }

  /** Another tab wrote (or cleared) the state. */
  external(): void {
    const before = this.raw;
    this.pull();
    if (this.raw !== before) this.emit();
  }

  subscribe(fn: () => void): () => void { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  private emit() { for (const fn of [...this.listeners]) fn(); }
}

export const store = new Store(() => window.localStorage);
if (typeof window !== 'undefined') window.addEventListener('storage', e => { if (e.key === KEY) store.external(); });

export function useStore(): State {
  const [, seen] = useState(store.state);
  useEffect(() => { const on = () => seen(store.state); on(); return store.subscribe(on); }, []);
  return store.state;
}
