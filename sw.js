/* internetsiz de acilsin; internet varken yeni surumu arkada alir */
var C="aleks-1",F=["./","index.html","gorsel.js","ses1.js","ses2.js","ses3.js","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("aleks-")===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;e.respondWith(caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(m){var n=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});if(m){n["catch"](function(){});return m}return n})}))});
