const CACHE="bamboopulp-v2";
const CORE=["/","/index.html","/what-is-bamboo-pulp.html","/how-its-made.html","/bamboo-vs-wood-vs-recycled.html","/applications.html","/sustainability.html","/sourcing-guide.html","/certifications.html","/guides.html","/faq.html","/inquiry.html","/about.html","/terms.html","/privacy.html","/offline.html","/assets/style.css","/assets/app.js","/assets/chat-widget.js?v=1","/assets/config.js","/favicon.svg","/manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;})
    .catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==="navigate"?caches.match("/offline.html"):Response.error()))));
});
