// Rivan Scents CRM: network first (always fresh), offline copy, and phone notifications
const C="rivan-crm-v41";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json"])).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){d={title:"Rivan Scents",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Rivan Scents",{body:d.body||"",tag:d.tag||undefined,renotify:!!d.tag,icon:"../icon-192.png",badge:"../icon-192.png",vibrate:[200,100,200,100,300],data:{url:"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w)return w.focus()}return clients.openWindow("./")}))});
