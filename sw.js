const C='gh-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','a.js','b.js','c.js','qrcode.js'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('gh-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?caches.match('./'):Response.error())))});
