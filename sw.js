/* الشبكة أولًا، والنسخة المحفوظة عند انقطاع الإنترنت */
const C='space-v32',F=['./','index.html','engine.js?v=32','activities.js?v=32','sound.js?v=32','adapt.js?v=32','narrate.js?v=32','goals.js?v=32','theme.js?v=32','lessons.js?v=32','lesson2.js?v=32','lesson3.js?v=32','lesson4.js?v=32','lesson5.js?v=32','lesson6.js?v=32','deck.js?v=32','app.js?v=32','tutor.js?v=32','photo-1985.jpg','photo-2023.jpg','icon-192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('space-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&!/\.mp3$/.test(u.pathname)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
