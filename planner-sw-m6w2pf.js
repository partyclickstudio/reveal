const CN='wplanner-m6w2pf-v1',CORE=['planner-m6w2pf.html','planner-icon.png','planner-m6w2pf.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CN).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 const mine=u.origin===location.origin&&(u.pathname.includes('planner-m6w2pf')||u.pathname.endsWith('planner-icon.png'));const font=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(!mine&&!font)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CN).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});