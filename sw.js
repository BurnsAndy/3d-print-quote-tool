const cacheName='platework-sealed-7c78c7c544de6f6a';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.open(cacheName).then(c=>c.match('./index.html'))));return}
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(event.request))||fetch(event.request)))});




