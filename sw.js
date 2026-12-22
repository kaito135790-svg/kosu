/* 個数管理：通知の受け取り */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '個数管理', {
    body: d.body || 'アプリを開いて確認してください', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'kosu', renotify: true
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(l){
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(self.registration.scope) === 0) return l[i].focus();
    return self.clients.openWindow('./');
  }));
});
