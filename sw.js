'use strict';
const CACHE_NAME='finance-pwa-shell-v39';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES))));
self.addEventListener('message',event=>{
  if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('finance-pwa-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  // Shell files: network-first so a new deploy shows on next open;
  // cache is only the offline fallback. Icons/vendor stay cache-first.
  const isShell=/(\/|\/index\.html|\/app\.js|\/styles\.css|\/manifest\.webmanifest)$/.test(url.pathname);
  if(isShell){
    // Stale-while-revalidate: serve cache instantly (fast open), refresh
    // cache in background; a new deploy waits, then surfaces via the update toast.
    event.respondWith(caches.match(event.request).then(cached=>{
      const network=fetch(event.request).then(response=>{
        if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));}
        return response;
      }).catch(()=>cached||caches.match('./index.html'));
      return cached||network;
    }));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>caches.match('./index.html'))));
});
