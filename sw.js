// Gym floor service worker: everything the app needs is cached on install, so it opens offline.
const VERSION = '8aff2bd35ea8';
const FILES = ["apple-touch-icon.png","barlow-400.woff2","barlow-500.woff2","barlow-600.woff2","barlow-condensed-600.woff2","barlow-condensed-700.woff2","favicon-32.png","fonts.css","icon-192.png","icon-512.png","./","manifest.webmanifest","maskable-512.png","OFL.txt","three.LICENSE.txt","three.min.js"];
const CACHE = 'gym-floor-' + VERSION;
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gym-floor-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === 'navigate' ? './' : req;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true }))
    .then((hit) => hit || fetch(req)));
});
