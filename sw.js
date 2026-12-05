/* Service worker: lưu sẵn ứng dụng để mở được khi không có mạng.
   Khi sửa nội dung, tăng VERSION để máy người dùng tải bản mới. */
const VERSION = 'tcdn-v1.1-r2';
const DOCS_CACHE = 'tcdn-docs'; // slide PDF đã mở được giữ lại qua các phiên bản để đọc khi không có mạng
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'data/_base.js', 'data/ch01.js', 'data/ch02.js', 'data/ch03.js', 'data/ch04.js', 'data/ch05.js',
  'data/ch13.js', 'data/ch15.js', 'data/ch16.js', 'data/ch19.js', 'data/ch26.js', 'data/ch28.js', 'data/more.js',
  'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== DOCS_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// PDF: lấy bản đã lưu nếu có (mở tức thì, không cần mạng), chưa có thì tải về rồi lưu lại
async function pdfResponse(req) {
  const cache = await caches.open(DOCS_CACHE);
  const key = req.url.split('#')[0];
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) cache.put(key, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Chỉ xử lý file của chính ứng dụng; lệnh gọi AI và API máy cục bộ đi thẳng
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/my/')) return;
  if (url.pathname.includes('/docs/')) { if (/\.pdf$/i.test(url.pathname)) e.respondWith(pdfResponse(req)); return; }
  // Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
