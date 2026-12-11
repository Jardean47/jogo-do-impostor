self.addEventListener('install',e=>{e.waitUntil(caches.open('app-v3').then(c=>c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=='app-v3').map(k=>caches.delete(k)))).then(()=>clients.claim()));});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('app-v3').then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
