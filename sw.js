const V = 'jiao-rank-v8';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './vendor/jszip.min.js', './vendor/supabase.min.js',
  './assets/bg1.jpg', './assets/bg2.jpg', './assets/bracket_bg.jpg', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-180.png', './assets/half_zeyuan.jpg', './assets/half_lizhe.jpg', './assets/half_xiaobo.jpg', './assets/half_yixuan.jpg',
  ...['gold_15', 'gold_24', 'silver_15', 'silver_24'].map(n => `./assets/medal_${n}.png`),
  ...Array.from({ length: 16 }, (_, i) => `./assets/photo_card${String(i + 1).padStart(2, '0')}.png`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // app files: network first so updates arrive, cache fallback for offline
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  // Google Fonts: cache first
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const c = r.clone(); caches.open(V + '-fonts').then(x => x.put(e.request, c)); return r; })));
  }
});
