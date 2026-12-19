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
// 19.12.2026: известия (Web Push) — праща ги компютърът след всяко обновяване, когато има нещо ново
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) { d = {title: 'TRUCK STATUS', body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'TRUCK STATUS',
    {body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [200, 100, 200]}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => {
    for (const c of l) { if ('focus' in c) { c.navigate && c.navigate(c.url); return c.focus(); } }
    return clients.openWindow('./');
  }));
});
