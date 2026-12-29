/* Online immer die neueste Version laden, offline aus dem Zwischenspeicher. */
const PREFIX = 'schnobbies-year-';
const CACHE = PREFIX + 'v7';
const FILES = ['./','index.html','app.js','post.js','uebernahme.js','kalender.html','food.js','rezepte.txt','bebas.woff2','pinyon.woff2','manrope.woff2','abril.woff2','playfair.woff2','playfair-italic.woff2','manifest.json','inter.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
/* Nur eigene alte Caches löschen: andere Apps unter derselben github.io-Adresse teilen sich den Speicher. */
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request.url, { cache: 'no-cache' });
      if (r.ok) c.put(e.request.url, r.clone()).catch(() => {});
      return r;
    } catch (_) {
      return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? await c.match('index.html') : null) || Response.error();
    }
  })());
});
