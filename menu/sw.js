var VERSION = '10';
var CACHE = 'one-menu-v' + VERSION;
var CORE = [
  './',
  'index.html',
  'css/menu.css',
  'js/config.js',
  'js/menu-data.js',
  'js/app.js',
  'manifest.webmanifest',
  'assets/art/cover.jpg',
  'assets/art/cover-blur.jpg',
  'assets/art/logo.png',
  'assets/art/ink-bg.jpg',
  'assets/art/grain.png',
  'assets/art/face.jpg',
  'assets/art/fog.png',
  'assets/fonts/heebo-hebrew.woff2',
  'assets/fonts/heebo-latin.woff2',
  'assets/fonts/frank-ruhl-libre-hebrew.woff2',
  'assets/fonts/frank-ruhl-libre-latin.woff2',
  'assets/fonts/cormorant-garamond-latin.woff2',
  'assets/fonts/cormorant-garamond-cyrillic.woff2',
  'assets/icons/icon-180.png',
  'assets/icons/icon-192.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE && k.indexOf('one-menu-') === 0) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function store(request, response) {
  if (response && response.ok && response.type === 'basic') {
    var copy = response.clone();
    caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
  }
  return response;
}

function networkFirst(request) {
  return new Promise(function (resolve, reject) {
    var settled = false;
    var timer = setTimeout(function () {
      caches.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit && !settled) { settled = true; resolve(hit); }
      });
    }, 3000);
    fetch(request).then(function (response) {
      clearTimeout(timer);
      store(request, response);
      if (!settled) { settled = true; resolve(response); }
    }).catch(function () {
      clearTimeout(timer);
      caches.match(request, { ignoreSearch: true }).then(function (hit) {
        if (settled) return;
        settled = true;
        if (hit) resolve(hit); else reject(new Error('offline'));
      });
    });
  });
}

function cacheFirst(request) {
  return caches.match(request).then(function (hit) {
    var fresh = fetch(request).then(function (response) { return store(request, response); });
    if (hit) { fresh.catch(function () {}); return hit; }
    return fresh;
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.headers.has('range')) return;

  var isMedia = /\.(?:jpe?g|png|webp|avif|gif|svg|woff2?)$/i.test(url.pathname);
  event.respondWith(isMedia ? cacheFirst(request) : networkFirst(request));
});
