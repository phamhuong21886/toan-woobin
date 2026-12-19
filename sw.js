// Lưu app vào máy để mở được khi không có mạng.
const CACHE = 'toan-woobin-v14';
const SHELL = ['./', 'index.html', 'toan.js', 'cau-tre-em.js', 'giao-tiep.js', 'van-phong.js', 'phong-van.js', 'topik.js', 'kiip.js', 'tu-vung-data.js', 'tu-vung.js', 'kiip-dlg.js', 'kiip-bai.js', 'thi.js', 'danh-gia.js', 'thoi-quen.js', 'nguoi-lon.js', 'tieng-han.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Có mạng: lấy bản mới nhất rồi lưu lại; mất mạng: dùng bản đã lưu.
  e.respondWith(
    fetch(e.request).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match('index.html')))
  );
});
