const V='kfm-v75-auth-pending-fix-20261205';
const FILES=['./','index.html','KFM_Accounts_Enterprise_2026.html','admin.html','manifest.webmanifest','classic-dark-glass.css','kfm-user-logo.png','icon-192.png','icon-512.png','icon-v3-192.png','icon-v3-512.png','icon-v3-maskable-192.png','icon-v3-maskable-512.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function themedPage(res){
 const type=res.headers.get('content-type')||'';
 if(!type.includes('text/html'))return res;
 let html=await res.text();
 if(!html.includes('classic-dark-glass.css')){
  const boot='<script id="kfm-classic-glass-default">(function(){try{var p=JSON.parse(localStorage.getItem("kfm_v10_ui")||"{}");if(!p.mode)document.documentElement.dataset.theme="light"}catch(e){document.documentElement.dataset.theme="light"}})();</script>';
  const link='<link rel="stylesheet" href="./classic-dark-glass.css">';
  html=html.replace(/<\/head>/i,boot+link+'</head>');
 }
 const headers=new Headers(res.headers);
 headers.delete('content-length');headers.delete('content-encoding');headers.delete('etag');
 return new Response(html,{status:res.status,statusText:res.statusText,headers});
}
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith((async()=>{
   try{
    const res=await fetch(r);
    if(res&&res.ok){
     const out=await themedPage(res);
     const cp=out.clone();
     await caches.open(V).then(c=>c.put(r,cp));
     return out;
    }
    return res;
   }catch(err){return caches.match(r).then(h=>h||caches.match('index.html'))}
  })());
  return;
 }
 e.respondWith(caches.match(r).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
  return hit||net;
 }));
});
