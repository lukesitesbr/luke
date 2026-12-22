// desliga o cache da versao anterior nos aparelhos que ja visitaram
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rebeka-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
