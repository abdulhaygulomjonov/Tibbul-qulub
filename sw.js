var C='tq-v2',F=['./','index.html','admin.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
/* avval tarmoq, internet bo'lmasa kesh. Firebase so'rovlari keshlanmaydi. */
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=='GET'||(u.origin!==location.origin&&!font))return;
 e.respondWith(fetch(r).then(function(x){if(x.ok||x.type==='opaque'){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html'):Response.error())})}))});
