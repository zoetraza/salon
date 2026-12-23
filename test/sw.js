// Zoetra: keeps the app on the phone so it opens without signal.
const CACHE = 'zsalontest-10';
const SHELL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "app-192.png", "app-512.png", "bricolage-grotesque-600.woff2", "bricolage-grotesque-700.woff2", "bricolage-grotesque-800.woff2", "figtree-500.woff2", "figtree-600.woff2", "figtree-700.woff2", "uhb/icon.png", "uhb/ihc-400.woff2", "uhb/ihc-700.woff2", "uhb/ihq-500.woff2", "uhb/ihq-700.woff2", "uhb/logo.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
/* only this app's own old copies: other apps can share this web address */
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zsalontest-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
