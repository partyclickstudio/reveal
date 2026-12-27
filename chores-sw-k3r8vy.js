const CN='chores-k3r8vy-v1',CORE=['chores-k3r8vy.html','chores-icon.png','chores-k3r8vy.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CN).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 const mine=u.origin===location.origin&&(u.pathname.includes('chores-k3r8vy')||u.pathname.endsWith('chores-icon.png'));const font=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(!mine&&!font)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CN).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});