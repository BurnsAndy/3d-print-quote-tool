const files = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const cacheName = 'platework-public-v6:' + self.registration.scope;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(file, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const previous of ['platework-public-v5:' + self.registration.scope, 'platework-public-v4:' + self.registration.scope, 'platework-public-v3:' + self.registration.scope, 'platework-public-v2:' + self.registration.scope, 'platework-public-v1:' + self.registration.scope, 'platework-sealed-7c78c7c544de6f6a']) {
    if (await caches.has(previous)) {
      const cache = await caches.open(previous);
      for (const file of files) await cache.delete(new URL(file, self.registration.scope));
      if (!(await cache.keys()).length) await caches.delete(previous);
    }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') {
      try { return await fetch(request); }
      catch { return (await cache.match('./index.html')) || Response.error(); }
    }
    return (await cache.match(request)) || fetch(request);
  })());
});




