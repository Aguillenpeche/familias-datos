const CACHE='familias-6243e9a725-a0286fc9b';
const FILES=["./", "admin.html", "icon-180.png", "icon-192.png", "icon-512.png", "icon-admin-180.png", "icon-admin-192.png", "icon-admin-512.png", "icon-admin-maskable-512.png", "icon-maskable-512.png", "index.html", "manifest-admin.webmanifest", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(u.origin!==location.origin) return;
  if(u.pathname.endsWith('config.js')){ e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); return res;}).catch(()=>caches.match('./index.html'))));});
