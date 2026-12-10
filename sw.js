const CACHE='familias-2bc5e5d45e-ad1aff4e0';
const FILES=["./", "admin.html", "icon-180.png", "icon-192.png", "icon-512.png", "icon-admin-180.png", "icon-admin-192.png", "icon-admin-512.png", "icon-admin-maskable-512.png", "icon-maskable-512.png", "index.html", "manifest-admin.webmanifest", "manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{};}catch(_){d={body:e.data?e.data.text():''};}
  const jobs=[self.registration.showNotification(d.title||'Familias',{body:d.body||'',icon:'icon-192.png',badge:'badge-96.png',tag:d.tag||'familias',data:{url:d.url||'./'}})];
  if(self.navigator&&self.navigator.setAppBadge) jobs.push(self.navigator.setAppBadge(d.n||1).catch(()=>{}));
  e.waitUntil(Promise.all(jobs));});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c){if(c.navigate) c.navigate(url).catch(()=>{});return c.focus();}}return clients.openWindow(url);}));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(u.origin!==location.origin) return;
  if(u.pathname.endsWith('config.js')){ e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); return res;}).catch(()=>caches.match('./index.html'))));});
