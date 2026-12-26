/* الشبكة أولًا، والنسخة المحفوظة عند انقطاع الإنترنت */
const C='space-v26',F=['./','index.html','engine.js?v=26','activities.js?v=26','sound.js?v=26','adapt.js?v=26','narrate.js?v=26','goals.js?v=26','lessons.js?v=26','lesson2.js?v=26','app.js?v=26','tutor.js?v=26','photo-1985.jpg','photo-2023.jpg','icon-192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('space-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&!/\.mp3$/.test(u.pathname)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
