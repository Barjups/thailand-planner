/* Thai Planner: static shell only. Never cache script.google.com responses or user data. */
const CACHE_NAME='thai-planner-shell-v13';
const SCOPE='/thailand-planner/';
const BASE= SCOPE;
const EXTERNAL_ASSETS=[
  '/thailand-planner/app.js?v=13',
  '/thailand-planner/planner-core.js?v=13',
  '/thailand-planner/planner-features.js?v=13',
  '/thailand-planner/manifest.json',
  '/thailand-planner/apple-touch-icon.png',
  '/thailand-planner/icon-192.png',
  '/thailand-planner/icon-512.png',
  '/thailand-planner/styles.css?v=13',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.0/Sortable.min.js'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(async cache=>{
    await cache.add(BASE);
    await cache.addAll(EXTERNAL_ASSETS.filter(url=>url.startsWith(SCOPE)));
    await Promise.allSettled(EXTERNAL_ASSETS.filter(url=>!url.startsWith(SCOPE)).map(url=>cache.add(url)));
    self.skipWaiting();
  }));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('thai-planner-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.hostname==='script.google.com'||url.hostname.endsWith('.googleusercontent.com'))return;
  if(request.mode==='navigate'&&url.origin===self.location.origin){
    event.respondWith(fetch(request).then(async response=>{
      if(response.ok)(await caches.open(CACHE_NAME)).put(BASE,response.clone());
      return response;
    }).catch(()=>caches.match(BASE)));
    return;
  }
  if(EXTERNAL_ASSETS.includes(url.href)||url.origin===self.location.origin||['fonts.gstatic.com','cdnjs.cloudflare.com'].includes(url.hostname)){
    event.respondWith(caches.match(request).then(cached=>{
      const network=fetch(request,{cache:url.origin===self.location.origin?'no-cache':'default'}).then(async response=>{
        if(response.ok||response.type==='opaque'){
          (await caches.open(CACHE_NAME)).put(request,response.clone());
        }
        return response;
      });
      if(url.origin===self.location.origin)return network.catch(()=>cached);if(cached){event.waitUntil(network.catch(()=>{}));return cached;}return network;
    }));
  }
});
