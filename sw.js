// Guarda la app y sus librerías para que funcione sin cobertura
const C="checklist-v11";
const PRE=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png",
"https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 // la página: primero red (para recibir actualizaciones), si no hay cobertura, la copia guardada
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put("./index.html",cp));return r}).catch(()=>caches.match("./index.html")));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(u.origin===location.origin||u.host.includes("cdnjs")||u.host.includes("fonts.g")){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})));
});
