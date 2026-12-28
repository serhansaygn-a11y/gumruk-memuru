/* GuMruk paneli - servis iscigi
   Bukahde onbellek kullanmaz; guncel dosyalar her zaman sunucudan gelir. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
