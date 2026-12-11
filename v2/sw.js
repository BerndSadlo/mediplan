/* Offline-Cache: Seite wird beim ersten Laden gespeichert und danach ohne Netz geoeffnet. */
var CACHE = 'mediplan2-v1'; /* Version 2 (Entwicklung): eigener Cache, laeuft neben Version 1 */
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('mediplan2-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  if (new URL(e.request.url).pathname.indexOf('/api/') >= 0) return;   /* Serverdaten nie zwischenspeichern */   /* GitHub-API u. a. nie aus dem Cache bedienen */
  e.respondWith(caches.match(e.request).then(function (hit) {
    var net = fetch(e.request).then(function (res) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return res; }).catch(function () { return hit; });
    return hit || net;
  }));
});
