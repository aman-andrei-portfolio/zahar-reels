// Notificările site-ului (21.12): „Ai reels noi”. Doar afișează ce trimite aplicația; nu ține nimic în cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  const title = String(d.title || 'Reels noi').slice(0, 80);
  const body = String(d.body || 'Ai reels noi de aprobat').slice(0, 200);
  e.waitUntil(self.registration.showNotification(title, {
    body, tag: 'reels-noi', renotify: true, data: { url: d.url || './#aproba' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url.startsWith(self.registration.scope)) { w.navigate(url); return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
