const CACHE_NAME = 'hoc-nghe-v5.4';
const ASSETS_TO_CACHE = [
  '/Selflearn/',
  '/Selflearn/index.html',
  '/Selflearn/da.js',
  '/Selflearn/qa.js',
  '/Selflearn/excel.js',
  '/Selflearn/tester.js',
  '/Selflearn/ai-literacy.js',
  '/Selflearn/ai-automation.js',
  '/Selflearn/ai-quality.js',
  '/Selflearn/glossary.js',
  '/Selflearn/manifest.json',
  '/Selflearn/icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
