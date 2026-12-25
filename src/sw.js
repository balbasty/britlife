// Filled in at build time by vite.config.ts.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const SUMS = __SUMS__; // SHA-256 of the page, scripts and styles
const PICTURES = __PICTURES__; // file name to fingerprint: the start of its SHA-256
const SIZE = __SIZE__; // bytes the pictures take up
const DRAWINGS = 'life-in-the-uk-pictures';
const CACHE = `life-in-the-uk-${VERSION}`;

// Every version is stored whole or not at all, so the cached page always matches its scripts.
self.addEventListener('install', e => {
  e.waitUntil(install().then(() => self.skipWaiting()));
});
async function install() {
  const had = await caches.has(CACHE), all = await Promise.all(FILES.map(async f => {
    const r = await fetch(new Request(f, { cache: 'reload' }));
    if (!r.ok || !(await sound(f, r))) throw new Error(`not this version: ${f}`); // the site is still being published. The browser tries again later
    return [f, r];
  }));
  const cache = await caches.open(CACHE);
  try { await Promise.all(all.map(([f, r]) => cache.put(f, r))); } catch (e) { if (!had) await caches.delete(CACHE); throw e; }
}
const sha256 = async bytes => [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
/** Whether a file is the one this worker was built with. The date in the page does not count: it alone does not make a new version. */
async function sound(name, r) {
  if (!Object.hasOwn(SUMS, name)) return true;
  let bytes = await r.clone().arrayBuffer();
  if (/(\/|\.html)$/.test(name)) bytes = new TextEncoder().encode(new TextDecoder('utf-8', { ignoreBOM: true }).decode(bytes).replace(/<meta name="built" content="[\dT:.Z-]*" \/>/, ''));
  return await sha256(bytes) === SUMS[name];
}
/**
 * A stored file, unless it is not what this worker put there: other pages on the same address can write to this store.
 * That one is thrown away. Undefined when there is none to use.
 */
const TYPES = { js: 'text/javascript', css: 'text/css', html: 'text/html; charset=utf-8' };
async function stored(url) {
  const cache = await caches.open(CACHE), r = await cache.match(url), name = `./${url.slice(new URL('./', location.href).href.length)}`;
  if (!r || !Object.hasOwn(SUMS, name)) return r;
  if (!(await sound(name, r))) { await cache.delete(url); return undefined; }
  return r.type === 'basic' && r.url === url ? r : new Response(r.body, { headers: { 'content-type': TYPES[name.split('.').pop()] ?? TYPES.html } }); // the headers may be someone else's too
}
/** From the site, and back into the store if it is the right one, so that it works offline again. */
async function afresh(url) {
  const r = await fetch(url, { cache: 'reload' }), name = `./${url.slice(new URL('./', location.href).href.length)}`;
  if (r.ok && Object.hasOwn(SUMS, name) && await sound(name, r)) await (await caches.open(CACHE)).put(url, r.clone()).catch(() => { /* no room: it still loads */ });
  return r;
}
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('life-in-the-uk-') && k !== CACHE && k !== DRAWINGS).map(k => caches.delete(k)))).then(sweep).then(() => self.clients.claim()));
});
// Pictures are kept under a name that includes their fingerprint, when first used or when the page asks for all of them.
const keyFor = file => new URL(`./pictures/${file}?${PICTURES[file]}`, location.href).href;
async function sweep() {
  const drawings = await caches.open(DRAWINGS), current = new Set(Object.keys(PICTURES).map(keyFor));
  await Promise.all((await drawings.keys()).filter(r => !current.has(r.url)).map(r => drawings.delete(r)));
}
async function drawing(file, keep) {
  const drawings = await caches.open(DRAWINGS), kept = await drawings.match(keyFor(file));
  if (kept) return kept;
  const r = await fetch(`./pictures/${file}`, { cache: 'no-cache' });
  if (r.ok) keep(r.clone().arrayBuffer().then(b => store(drawings, file, b)).catch(() => { /* no room: it still shows */ }));
  return r;
}
/** Keeps a picture only if it is the one this version expects: while a new version is being published, the site can still send the old one. */
async function store(drawings, file, bytes) {
  if (!(await sha256(bytes)).startsWith(PICTURES[file])) return false;
  await drawings.put(keyFor(file), new Response(bytes, { headers: { 'content-type': 'image/svg+xml' } }));
  return true;
}

// Storing every picture. The page asks once it is idle; nothing here holds up installing or a request from the page.
const FEW = 40; // up to this many are fetched one by one, beyond it the single file with all of them is lighter
const TOTAL = Object.keys(PICTURES).length;
let filling = null, progress = null;
async function missing() {
  const kept = new Set((await (await caches.open(DRAWINGS)).keys()).map(r => r.url));
  return Object.keys(PICTURES).filter(f => !kept.has(keyFor(f)));
}
const report = (have, state, why) => ({ pictures: { have, total: TOTAL, state, why } });
async function tell(message) { for (const c of await self.clients.matchAll({ includeUncontrolled: true, type: 'window' })) c.postMessage(message); }
/** Resolves with what went wrong, or undefined. Everything stored up to that point stays, so the next try starts from there. */
async function fill(files) {
  const drawings = await caches.open(DRAWINGS), signal = AbortSignal.timeout?.(240e3), group = files.length > FEW ? 24 : 6;
  let have = TOTAL - files.length, stale = false, pack = null;
  const say = () => tell(progress = report(have, 'busy'));
  await say();
  const room = await self.navigator.storage?.estimate?.().catch(() => null);
  if (room?.quota && room.quota - room.usage < SIZE * files.length / TOTAL) return 'full';
  try {
    if (files.length > FEW) {
      const r = await fetch('./pictures.json', { cache: 'no-store', priority: 'low', signal });
      if (!r.ok) return 'failed';
      pack = await r.json();
    }
  } catch { return 'failed'; }
  const bytes = async file => {
    if (pack) return Object.hasOwn(pack, file) ? new TextEncoder().encode(pack[file]) : null;
    const r = await fetch(`./pictures/${file}`, { cache: 'no-cache', priority: 'low', signal });
    if (!r.ok && r.status !== 404) throw new Error(String(r.status));
    return r.ok ? r.arrayBuffer() : null;
  };
  for (let i = 0; i < files.length; i += group) {
    if (self.registration.waiting) return 'replaced'; // a newer version is ready and carries on from here
    const done = await Promise.all(files.slice(i, i + group).map(async f => {
      let b;
      try { b = await bytes(f); } catch { return 'failed'; }
      if (!b) return 'stale';
      try { return await store(drawings, f, b) ? 'stored' : 'stale'; } catch { return 'full'; }
    }));
    have += done.filter(d => d === 'stored').length;
    stale ||= done.includes('stale');
    await say();
    const why = done.find(d => d === 'failed' || d === 'full');
    if (why) return why;
  }
  return stale ? 'stale' : undefined;
}
async function fillOnce() {
  let why;
  try {
    const files = await missing();
    if (files.length) why = await fill(files);
  } catch { why = 'full'; } // the store itself cannot be opened or listed
  const left = await missing().then(m => m.length, () => TOTAL);
  progress = null; filling = null;
  await tell(report(TOTAL - left, left ? 'part' : 'done', left ? why : undefined));
}
self.addEventListener('message', e => {
  if (e.data?.app === 'which') e.source?.postMessage({ app: { version: VERSION, files: FILES } }); // an open page finds out whether it is still the current one
  const ask = e.data?.pictures;
  if (ask === 'fill') e.waitUntil(filling ??= fillOnce());
  if (ask === 'look') e.waitUntil((async () => {
    const left = progress ? null : (await missing().catch(() => Object.keys(PICTURES))).length;
    e.source?.postMessage(progress ?? report(TOTAL - left, left ? 'part' : 'done'));
  })());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Network first: anyone online gets the current page. Offline, or after 4 slow seconds, the stored one.
    // The terms and privacy pages are pages of their own; any other address is the app.
    // The host may drop the .html from their addresses.
    const here = url.origin + url.pathname;
    const page = async () => (await stored(here)) ?? (await stored(`${here}.html`)) ?? stored(new URL('./index.html', location.href).href);
    const net = fetch(url.pathname, // never the query or fragment, which could carry a sign-in reply
      { cache: 'no-cache' }).then(r => (!r.ok ? Promise.reject(new Error(String(r.status))) : r.redirected ? new Response(r.body, { headers: { 'content-type': r.headers.get('content-type') ?? TYPES.html } }) : r)); // browsers refuse a redirected answer here
    const slow = new Promise((resolve, reject) => setTimeout(() => page().then(r => (r ? resolve(r) : reject(new Error('not stored')))), 4000));
    e.respondWith(Promise.any([net, slow]).catch(() => page().then(r => r ?? Response.error())));
    return;
  }
  const file = url.pathname.startsWith(new URL('./pictures/', location.href).pathname) ? url.pathname.split('/').pop() : '';
  if (Object.hasOwn(PICTURES, file)) { e.respondWith(drawing(file, p => e.waitUntil(p)).catch(() => Response.error())); return; }
  e.respondWith(stored(url.href).then(r => r ?? (url.pathname.startsWith(new URL('./', location.href).pathname) && /\.(js|css)$/.test(url.pathname) ? afresh(url.href) : fetch(e.request))));
});
