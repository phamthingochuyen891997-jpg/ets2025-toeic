// TOEIC ETS 2025 – service worker: mở nhanh, luôn lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu
const V = 'ets2025-v10';
const CORE = ['./', './app.html', './manifest.webmanifest', './icons/icon-192.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/ets2025-toeic/')) return;
  if (r.headers.has('range') || u.pathname.endsWith('.mp3')) return;
  if (u.pathname.includes('/icons/') || u.pathname.includes('/img/')) { e.respondWith(caches.match(r).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }))); return; }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(c => c || caches.match('./'))));
});
