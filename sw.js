// TRUCK STATUS — приложение за телефона (01.12.2026).
// Винаги взима най-новото от мрежата; без връзка показва последната заредена версия.
const C = 'ts-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, {cache: 'no-store'})
      .then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
