const C="lpv-2027-v2",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("lpv-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(req,res)=>{if(res.ok||res.type==="opaque"){const c2=res.clone();caches.open(C).then(c=>c.put(req,c2))}return res};
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
 const u=new URL(q.url);
 if(u.origin===self.location.origin){
  // File của app: lấy bản mới từ mạng trước, mất mạng mới dùng bản đã lưu
  e.respondWith(fetch(q,{cache:"no-cache"}).then(r=>put(q,r)).catch(()=>caches.match(q).then(r=>r||(q.mode==="navigate"?caches.match("index.html"):Response.error()))));
 }else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>put(q,res))));
 }});
