/* ==========================================================================
   IELTS PREP — sw.js (repository root)
   Cache-first service worker. Lives at the repo root so its default scope
   covers /www/ and the root redirect page.
   ========================================================================== */
var CACHE_NAME = 'ielts-prep-v4';
var ASSETS = [
  './index.html',
  './www/index.html',
  './www/css/style.css',
  './www/css/tests.css',
  './www/css/responsive.css',
  './www/js/storage.js',
  './www/js/a11y.js',
  './www/js/language.js',
  './www/js/tests.js',
  './www/js/app.js',
  './www/data/questions.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      var base = self.location.href.replace(/[^/]*$/, '');
      return Promise.all(ASSETS.map(function (rel) {
        var url = base + rel.replace(/^\.\//, '');
        return cache.add(url).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  try {
    var url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
  } catch (e) { return; }

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;

      return fetch(event.request).then(function (response) {
        if (response && response.status === 200 && response.type === 'basic') {
          var clone = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, clone).catch(function () {});
          });
        }
        return response;
      }).catch(function () {
        return caches.match('./www/index.html').then(function (fallback) {
          return fallback || new Response('Offline', {
            status: 503, statusText: 'Offline',
            headers: { 'Content-Type': 'text/plain' }
          });
        });
      });
    })
  );
});