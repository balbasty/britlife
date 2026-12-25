import { webcrypto } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { expect, it } from 'vitest';
import { worker } from '../scripts/worker.ts';

const HOME = 'https://example.org/app/', page = (date: string) => `<!doctype html>\n<meta name="built" content="${date}" /><script src="./assets/a.js"></script>é`, abs = (x: unknown) => new URL(typeof x === 'string' ? x : (x as { url: string }).url, HOME).href;
const ours = { './': page('2026-01-01T00:00:00.000Z'), './index.html': page('2026-01-01T00:00:00.000Z'), './assets/a.js': 'app()', './assets/a.css': 'b{}' }, JS = `${HOME}assets/a.js`;
/** The worker with a stand-in browser. `site` is what the server sends, `null` when offline. */
function start(site: Record<string, string> | null = ours) {
  const on: Record<string, (e: unknown) => void> = {}, disk = new Map<string, { text: string; headers?: Record<string, string> }>(), asked: string[] = [], world = { site };
  const cache = { match: async (k: unknown) => { const f = disk.get(abs(k)); return f && new Response(f.text, { headers: f.headers }); }, put: async (k: unknown, r: Response) => { disk.set(abs(k), { text: await r.text() }); }, delete: async (k: unknown) => disk.delete(abs(k)) };
  const fetch = async (x: unknown, init?: RequestInit) => { const url = abs(x), text = world.site?.[`./${url.slice(HOME.length)}`]; asked.push(`${url.slice(HOME.length)} ${init?.cache ?? ''}`); if (!world.site) throw new TypeError('offline'); return new Response(text ?? '', { status: text === undefined ? 404 : 200 }); };
  const source = readFileSync(new URL('../src/sw.js', import.meta.url), 'utf8');
  runInNewContext(worker(source, 'v', Object.keys(ours), {}, ours), { self: { addEventListener: (t: string, f: (e: unknown) => void) => { on[t] = f; }, skipWaiting: async () => {} }, caches: { open: async () => cache, has: async () => disk.size > 0, delete: async () => disk.clear() }, fetch, Request: class { url: string; constructor(u: string) { this.url = abs(u); } }, Response, URL, TextEncoder, TextDecoder, AbortSignal, Uint8Array, crypto: webcrypto, location: new URL(HOME), setTimeout });
  const install = () => { let p: Promise<unknown> | undefined; on.install!({ waitUntil: (x: Promise<unknown>) => { p = x; } }); return p!; };
  const get = async (url: string, mode = 'no-cors') => { let p: Promise<Response> | undefined; on.fetch!({ request: { method: 'GET', mode, url }, respondWith: (x: Promise<Response>) => { p = x; }, waitUntil: () => {} }); const r = await p!; return { text: await r.text(), ok: r.ok, headers: r.headers }; };
  return { install, get, disk, asked, world };
}
it('serves the stored app without the network', async () => {
  const w = start(); await w.install(); w.asked.length = 0; w.world.site = null;
  expect((await w.get(JS)).text).toBe('app()'); expect(w.asked).toEqual([]); expect((await w.get(HOME, 'navigate')).text).toBe(ours['./']);
});
it('does not hand out a script that was swapped, and puts the right one back', async () => {
  const w = start(); await w.install(); w.disk.set(JS, { text: 'steal()' }); w.asked.length = 0;
  expect((await w.get(JS)).text).toBe('app()'); expect(w.asked).toEqual(['assets/a.js reload']); expect(w.disk.get(JS)!.text).toBe('app()');
  w.disk.set(JS, { text: 'steal()' }); w.world.site = null; await expect(w.get(JS)).rejects.toThrow();
});
it('does not hand out a swapped page offline, nor headers it did not store', async () => {
  const w = start(); await w.install(); w.world.site = null; w.disk.set(HOME, { text: page('2026-01-01T00:00:00.000Z" http-equiv="refresh') }); w.disk.set(`${HOME}index.html`, { text: ours['./index.html'], headers: { refresh: '0;url=/other/' } });
  const r = await w.get(HOME, 'navigate'); expect(r.text).toBe(ours['./index.html']); expect(r.headers.get('refresh')).toBeNull(); expect(r.headers.get('content-type')).toMatch(/text\/html/);
});
it('takes a page that differs only in its date, and refuses to install a mix of versions', async () => {
  const later = { ...ours, './': page('2026-02-02T00:00:00.000Z'), './index.html': page('2026-02-02T00:00:00.000Z') }, w = start(later); await w.install(); w.world.site = null; expect((await w.get(HOME, 'navigate')).text).toContain('2026-02-02');
  const mixed = start({ ...ours, './index.html': 'an older page' }); await expect(mixed.install()).rejects.toThrow(/not this version/); expect(mixed.disk.size).toBe(0);
});
