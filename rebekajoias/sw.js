// cache: pagina sempre atual, arquivos pesados guardados no aparelho
const V='rebeka-5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rebeka-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put('pagina',c)))}return x}).catch(()=>caches.open(V).then(k=>k.match('pagina')).then(x=>x||Response.error())));return}
 if(/\/(fotos|fontes)\/|abertura3d\.js/.test(u.pathname))e.respondWith(caches.open(V).then(k=>k.match(r).then(x=>x||fetch(r).then(n=>{if(n.ok&&n.status===200)k.put(r,n.clone());return n}))))});
