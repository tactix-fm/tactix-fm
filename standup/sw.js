// Разгон: при интернете берёт свежую версию с сайта, без интернета открывает сохранённую
const CACHE='razgon-v2';
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./']).catch(()=>{}))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const url=new URL(r.url), font=/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(url.origin!==location.origin && !font) return;
  if(font){ // шрифты не меняются: сначала из памяти
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(r); if(hit) return hit; const res=await fetch(r); c.put(r,res.clone()); return res; }));
    return;
  }
  // страница: сначала сайт (свежая версия), если сети нет или она тормозит больше 3 секунд — сохранённая копия
  e.respondWith(caches.open(CACHE).then(async c=>{
    const key=r.mode==='navigate'? './' : r;
    const net=fetch(r,{cache:'no-cache'}).then(res=>{ if(res&&res.ok) c.put(key,res.clone()); return res; });
    const hit=await c.match(key);
    if(!hit) return net;
    return Promise.race([net.catch(()=>hit), new Promise(ok=>setTimeout(()=>ok(hit),3000))]);
  }));
});
