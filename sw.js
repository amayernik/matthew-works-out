// Keeps the tracker working with no signal: newest version when online, saved copy when not.
const C='workouts-1',FILES=['./','index.html','setup.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\./.test(u.hostname)))return;
  e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(e.request,{ignoreSearch:u.origin===location.origin});
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(!hit)return net;net.catch(()=>{});return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))])})())});
