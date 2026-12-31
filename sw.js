const CACHE = 'kasir-v1';
const CDN = 'https://cdn.tailwindcss.com/3.4.17';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(SHELL);
    await c.add(new Request(CDN, { mode: 'no-cors' })).catch(() => {});
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('kasir-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Hanya file tampilan yang di-cache. Data Apps Script selalu langsung dari server.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (req.url === CDN) {
    e.respondWith(caches.match(CDN).then(hit => hit || fetch(req)));
  } else if (url.origin === location.origin) {
    // ambil versi terbaru dulu, pakai cache bila offline
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })));
  }
});
