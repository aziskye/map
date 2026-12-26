/* Lets the monster tracker open without internet. Only looks after the tracker, never the map. */
const C='monster-tracker-1',OWN=['tracker.html','tracker.webmanifest','tracker-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(OWN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('monster-tracker-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const put=r=>{if(r&&r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r};
 /* libraries and fonts never change: use the saved copy */
 if(/^(www\.gstatic\.com|fonts\.gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname)){e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)));return}
 /* the tracker itself: newest version when online, saved copy when not */
 if(u.origin===location.origin&&OWN.some(n=>u.pathname.endsWith('/'+n)))e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())))});
