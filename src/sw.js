// Filled in at build time by vite.config.ts.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const PICTURES = __PICTURES__; // file name to fingerprint
const DRAWINGS = 'life-in-the-uk-pictures';
const CACHE = `life-in-the-uk-${VERSION}`;

// Every version is stored whole or not at all, so the cached page always matches its scripts.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('life-in-the-uk-') && k !== CACHE && k !== DRAWINGS).map(k => caches.delete(k)))).then(sweep).then(() => self.clients.claim()));
});
// Pictures are kept once they have been used (or fetched ahead for the next lesson), under a name that includes their fingerprint.
const keyFor = file => new URL(`./pictures/${file}?${PICTURES[file]}`, location.href).href;
async function sweep() {
  const drawings = await caches.open(DRAWINGS), current = new Set(Object.keys(PICTURES).map(keyFor));
  await Promise.all((await drawings.keys()).filter(r => !current.has(r.url)).map(r => drawings.delete(r)));
}
async function drawing(file, keep) {
  const drawings = await caches.open(DRAWINGS), kept = await drawings.match(keyFor(file));
  if (kept) return kept;
  const r = await fetch(`./pictures/${file}`, { cache: 'no-cache' });
  if (r.ok) keep(drawings.put(keyFor(file), r.clone()).catch(() => { /* no room: it still shows */ }));
  return r;
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Network first: anyone online gets the current page. Offline, or after 4 slow seconds, the stored one.
    // The terms and privacy pages are pages of their own; any other address is the app.
    const stored = () => caches.match(url.origin + url.pathname, { cacheName: CACHE }).then(r => r ?? caches.match('./index.html', { cacheName: CACHE }));
    const net = fetch(url.pathname, // never the query or fragment, which could carry a sign-in reply
      { cache: 'no-cache' }).then(r => (r.ok ? r : Promise.reject(new Error(String(r.status)))));
    const slow = new Promise((resolve, reject) => setTimeout(() => stored().then(r => (r ? resolve(r) : reject(new Error('not stored')))), 4000));
    e.respondWith(Promise.any([net, slow]).catch(() => stored().then(r => r ?? Response.error())));
    return;
  }
  const file = url.pathname.startsWith(new URL('./pictures/', location.href).pathname) ? url.pathname.split('/').pop() : '';
  if (Object.hasOwn(PICTURES, file)) { e.respondWith(drawing(file, p => e.waitUntil(p)).catch(() => Response.error())); return; }
  e.respondWith(caches.match(e.request).then(r => r ?? fetch(e.request)));
});
