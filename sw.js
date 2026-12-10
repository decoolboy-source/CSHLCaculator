// Service Worker — CSHL PWA (bản test nhanh, cài đặt được "Add to Home Screen")
// Chiến lược: cache-first cho app shell (HTML/JS/icon), network vẫn được ưu tiên khi
// online để không kẹt bản cũ trong giai đoạn đang test/sửa liên tục.
// Cache Storage dùng chung cả origin decoolboy-source.github.io: chỉ xóa cache của chính app này.
const CACHE_PREFIX = 'CSHLCaculator-';
// Tiền tố cũ của chính app này (trước khi đổi sang tên repo): vẫn dọn để không để lại cache rác.
const LEGACY_CACHE_PREFIX = 'cshl-pwa-';
const CACHE_NAME = CACHE_PREFIX + 'v12';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './vendor/lucide.min.js',
  './vendor/xlsx.full.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png',
  './assets/nasa-ui/fonts.css',
  './assets/nasa-ui/nasa-ui.js',
  './assets/climate-vn.js',
  './assets/nasa-ui/fonts/bvp-vi-400.woff2',
  './assets/nasa-ui/fonts/bvp-vi-600.woff2',
  './assets/nasa-ui/fonts/bvp-vi-700.woff2',
  './assets/nasa-ui/fonts/bvp-latin-400.woff2',
  './assets/nasa-ui/fonts/bvp-latin-600.woff2',
  './assets/nasa-ui/fonts/bvp-latin-700.woff2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(APP_SHELL); })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return (k.indexOf(CACHE_PREFIX) === 0 || k.indexOf(LEGACY_CACHE_PREFIX) === 0) && k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

// Network-first cho index.html (luôn lấy bản mới nhất khi đang test sửa code),
// cache-first cho các file tĩnh còn lại (vendor/icon) để load nhanh + chạy offline.
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isHtml = event.request.mode === 'navigate' || url.pathname.endsWith('index.html') || url.pathname === '/';

  if (isHtml) {
    event.respondWith(
      fetch(event.request).then(function (res) {
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, res.clone()); });
        return res;
      }).catch(function () { return caches.match(event.request).then(function (r) { return r || caches.match('./index.html'); }); })
    );
  } else {
    event.respondWith(
      caches.match(event.request).then(function (cached) {
        return cached || fetch(event.request).then(function (res) {
          caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, res.clone()); });
          return res;
        });
      })
    );
  }
});
