/* 讓我的衣櫥沒有網路也能打開；有網路時一律先拿最新版 */
const C='wardrobe-shell-6';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png?v=6'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('wardrobe-shell')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r.url,k))}return x})
  .catch(()=>caches.match(r.url).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
