// Filled in at build time by vite.config.ts.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const CACHE = `life-in-the-uk-${VERSION}`;

// Every version is stored whole or not at all, so the cached page always matches its scripts.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('life-in-the-uk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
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
  e.respondWith(caches.match(e.request).then(r => r ?? fetch(e.request)));
});
