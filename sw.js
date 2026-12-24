// 蟲誌 BugLog Minimal Service Worker (Network-First)
// 確保新版 Android Chrome 可辨識為獨立安裝應用程式 (Standalone PWA)，同時更新 GitHub Pages 時立即生效

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
