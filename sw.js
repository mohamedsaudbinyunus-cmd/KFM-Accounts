const V='kfm-v73-ledger-theme-20261205';
const FILES=['./','index.html','KFM_Accounts_Enterprise_2026.html','admin.html','manifest.webmanifest','kfm-user-logo.png','icon-192.png','icon-512.png','icon-v3-192.png','icon-v3-512.png','icon-v3-maskable-192.png','icon-v3-maskable-512.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // Pages: network first so updates and subscription changes apply immediately; cached copy when offline.
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
  return;
 }
 // Assets: cache first, refresh in background.
 e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}));
});
