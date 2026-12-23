import { useEffect, useState } from 'preact/hooks';
import { NewerVersionError, newState, parseState, type State } from './state';

export const KEY = 'life-in-the-uk:state';
export const RESCUE_KEY = 'life-in-the-uk:unreadable';
export type SaveStatus = 'ok' | 'unavailable' | 'full' | 'newer';

/**
 * Holds the state and mirrors it to localStorage. Every update first adopts whatever another tab has written, applies
 * the change to that, and writes back synchronously, so two open tabs add to each other instead of overwriting.
 */
export class Store {
  state: State;
  status: SaveStatus = 'ok';
  rescued = false;
  private raw: string | null = null; // last text known to be on disk
  private listeners = new Set<() => void>();

  constructor(private disk: () => Storage) {
    this.state = newState();
    try {
      const raw = this.disk().getItem(KEY);
      if (raw !== null) this.adopt(raw);
    } catch { this.status = 'unavailable'; }
  }

  /** Returns false when the text cannot be used; the original is kept aside rather than overwritten. */
  private adopt(raw: string): boolean {
    try {
      this.state = parseState(JSON.parse(raw));
      this.raw = raw;
      return true;
    } catch (e) {
      if (e instanceof NewerVersionError) { this.status = 'newer'; return false; }
      try { this.disk().setItem(RESCUE_KEY, raw); } catch { /* nothing more we can do */ }
      this.rescued = true;
      return false;
    }
  }

  private pull(): void {
    if (this.status !== 'ok') return; // unsaved changes live only in memory: do not drop them
    try {
      const raw = this.disk().getItem(KEY);
      if (raw !== null && raw !== this.raw) this.adopt(raw);
    } catch { this.status = 'unavailable'; }
  }

  update(change: (s: State) => State): void {
    this.pull();
    this.state = { ...change(this.state), updatedAt: Date.now() };
    if (this.status !== 'newer') {
      try {
        const raw = JSON.stringify(this.state);
        this.disk().setItem(KEY, raw);
        this.raw = raw;
        this.status = 'ok';
      } catch (e) {
        this.status = e instanceof DOMException && /quota/i.test(e.name) ? 'full' : 'unavailable';
      }
    }
    this.emit();
  }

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
