/* Service worker: lÆ°u sáºµn á»©ng dá»¥ng Ä‘á»ƒ má»Ÿ Ä‘Æ°á»£c khi khÃ´ng cÃ³ máº¡ng.
   Khi sá»­a ná»™i dung, tÄƒng VERSION Ä‘á»ƒ mÃ¡y ngÆ°á»i dÃ¹ng táº£i báº£n má»›i. */
const VERSION = 'tcdn-v1.1.1';
const DOCS_CACHE = 'tcdn-docs'; // slide PDF Ä‘Ã£ má»Ÿ Ä‘Æ°á»£c giá»¯ láº¡i qua cÃ¡c phiÃªn báº£n Ä‘á»ƒ Ä‘á»c khi khÃ´ng cÃ³ máº¡ng
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'data/_base.js', 'data/ch01.js', 'data/ch02.js', 'data/ch03.js', 'data/ch04.js', 'data/ch05.js',
  'data/ch15.js', 'data/ch16.js', 'data/ch19.js', 'data/ch26.js', 'data/ch28.js', 'data/more.js',
  'vendor/pdf.min.mjs', 'vendor/pdf.worker.min.mjs'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== DOCS_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// PDF: láº¥y báº£n Ä‘Ã£ lÆ°u náº¿u cÃ³ (má»Ÿ tá»©c thÃ¬, khÃ´ng cáº§n máº¡ng), chÆ°a cÃ³ thÃ¬ táº£i vá» rá»“i lÆ°u láº¡i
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
  // Chá»‰ xá»­ lÃ½ file cá»§a chÃ­nh á»©ng dá»¥ng; lá»‡nh gá»i AI vÃ  API mÃ¡y cá»¥c bá»™ Ä‘i tháº³ng
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/my/')) return;
  if (url.pathname.includes('/docs/')) { if (/\.pdf$/i.test(url.pathname)) e.respondWith(pdfResponse(req)); return; }
  // Æ¯u tiÃªn báº£n má»›i trÃªn máº¡ng, máº¥t máº¡ng thÃ¬ dÃ¹ng báº£n Ä‘Ã£ lÆ°u
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
