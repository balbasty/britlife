import { webcrypto } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { worker } from '../scripts/worker.ts';

const source = readFileSync(new URL('../src/sw.js', import.meta.url), 'utf8'), HOME = 'https://example.org/app/';
const art = (n: number, edition = 1) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`p-${i}.svg`, `<svg>é ${i} ${edition}</svg>`]));
interface Said { have: number; total: number; state: string; why?: string }

/** The real worker with a stand-in for the browser around it. `site` is what the web server holds, which may be another edition. */
function start({ mine, site = mine, disk = new Map<string, string>() }: { mine: Record<string, string>; site?: Record<string, string>; disk?: Map<string, string> }) {
  const on: Record<string, (e: unknown) => void> = {}, asked: string[] = [], said: Said[] = [];
  const world = { offline: false, room: Infinity, estimate: { quota: 1e9, usage: 0 }, waiting: null as object | null, onPut: () => {} };
  const cache = {
    keys: async () => [...disk.keys()].map(url => ({ url })), match: async (k: string) => (disk.has(k) ? new Response(disk.get(k)) : undefined), delete: async (r: { url: string }) => disk.delete(r.url),
    put: async (k: string, r: Response) => { world.onPut(); if (disk.size >= world.room) throw new DOMException('full', 'QuotaExceededError'); disk.set(k, await r.text()); },
  };
  const page = { postMessage: (m: { pictures: Said }) => { said.push(m.pictures); } };
  const self = { addEventListener: (type: string, f: (e: unknown) => void) => { on[type] = f; }, clients: { matchAll: async () => [page] }, registration: { get waiting() { return world.waiting; } }, navigator: { storage: { estimate: async () => world.estimate } } };
  const fetch = async (url: string) => {
    if (world.offline) throw new TypeError('offline');
    asked.push(url);
    if (url === './pictures.json') return new Response(JSON.stringify(site));
    const svg = site[url.split('/').pop()!];
    return new Response(svg ?? '', { status: svg ? 200 : 404 });
  };
  runInNewContext(worker(source, 'v', [], mine), { self, caches: { open: async () => cache }, fetch, Response, URL, TextEncoder, AbortSignal, Uint8Array, crypto: webcrypto, location: new URL(HOME) });
  const send = async (pictures: string) => { const waits: Promise<unknown>[] = []; on.message!({ data: { pictures }, source: page, waitUntil: (p: Promise<unknown>) => waits.push(p) }); await Promise.all(waits); return said.at(-1)!; };
  const get = async (file: string) => { const waits: Promise<unknown>[] = []; let reply: Promise<Response> | undefined; on.fetch!({ request: { method: 'GET', mode: 'no-cors', url: `${HOME}pictures/${file}` }, respondWith: (p: Promise<Response>) => { reply = p; }, waitUntil: (p: Promise<unknown>) => waits.push(p) }); const text = await (await reply!).text(); await Promise.all(waits); return text; };
  return { send, get, asked, said, disk, world };
}

describe('storing every picture', () => {
  it('unpacks the one file, and never asks again once complete', async () => {
    const mine = art(100), w = start({ mine });
    expect(await w.send('look')).toEqual({ have: 0, total: 100, state: 'part' });
    expect(await w.send('fill')).toMatchObject({ have: 100, total: 100, state: 'done' });
    expect(w.asked).toEqual(['./pictures.json']);
    expect(w.said.map(s => s.have)).toEqual([...w.said.map(s => s.have)].sort((a, b) => a - b));
    expect(new Set(w.disk.values())).toEqual(new Set(Object.values(mine)));
    await w.send('fill'); expect(w.asked).toHaveLength(1);
    w.world.offline = true; expect(await w.get('p-7.svg')).toBe(mine['p-7.svg']);
  });
  it('fetches a few singly after an update and keeps the rest', async () => {
    const old = start({ mine: art(100) }); await old.send('fill');
    const mine = { ...art(100), 'p-3.svg': '<svg>new</svg>', 'new.svg': '<svg>more</svg>' }, w = start({ mine, disk: old.disk });
    expect(await w.send('look')).toMatchObject({ have: 99, total: 101 });
    expect(await w.send('fill')).toMatchObject({ state: 'done' });
    expect(w.asked.sort()).toEqual(['./pictures/new.svg', './pictures/p-3.svg']);
  });
  it('never keeps old art under a new fingerprint', async () => {
    const site = { ...art(100), 'p-3.svg': '<svg>old</svg>' }, w = start({ mine: art(100), site });
    expect(await w.send('fill')).toMatchObject({ have: 99, state: 'part', why: 'stale' });
    expect(await w.send('fill')).toMatchObject({ have: 99, why: 'stale' }); // now singly, and still not taken
    expect(await w.get('p-3.svg')).toBe('<svg>old</svg>'); // better than nothing on screen, but not kept
    expect(w.disk.size).toBe(99);
    const all = start({ mine: art(100), site: art(100, 2) }); await all.send('fill'); expect(all.disk.size).toBe(0);
  });
  it('picks up after an interruption', async () => {
    const w = start({ mine: art(100) }); w.world.offline = true;
    expect(await w.send('fill')).toMatchObject({ have: 0, state: 'part', why: 'failed' });
    w.world.offline = false; let n = 0; w.world.onPut = () => { if (++n === 30) w.world.waiting = {}; };
    const cut = await w.send('fill'); expect(cut).toMatchObject({ state: 'part', why: 'replaced' }); expect(cut.have).toBeGreaterThan(0); expect(cut.have).toBeLessThan(100);
    const next = start({ mine: art(100), disk: w.disk }); expect(await next.send('fill')).toMatchObject({ have: 100, state: 'done' });
  });
  it('says so when there is no room, before downloading if it can tell', async () => {
    const w = start({ mine: art(100) }); w.world.room = 60;
    expect(await w.send('fill')).toMatchObject({ have: 60, state: 'part', why: 'full' });
    const small = start({ mine: art(100) }); small.world.estimate = { quota: 100, usage: 50 };
    expect(await small.send('fill')).toMatchObject({ why: 'full' }); expect(small.asked).toEqual([]);
  });
  it('downloads once however many tabs ask', async () => {
    const w = start({ mine: art(100) });
    await Promise.all([w.send('fill'), w.send('fill'), w.send('look'), w.send('fill')]);
    expect(w.asked).toEqual(['./pictures.json']); expect(w.said.at(-1)).toMatchObject({ state: 'done' });
  });
});
