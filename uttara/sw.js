var N="uttara-1",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(N).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("uttara-")===0&&x!==N}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(N).then(function(x){return x.put(q.mode==="navigate"?"./":q,c)}))}return r}).catch(function(){return caches.match(q.mode==="navigate"?"./":q)}))});
