const C='alianza-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon-192.png','apple-touch-icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='alianza-badge').map(x=>caches.delete(x)))));self.clients.claim()});
// 🔔 notificaciones (Firebase): siempre se muestran, y suben el número del ícono
self.addEventListener('push',e=>{let j={};try{j=e.data?e.data.json():{}}catch(x){}const d=j.data||j.notification||j||{};
  e.waitUntil((async()=>{let n=1;try{const c=await caches.open('alianza-badge');const r=await c.match('n');n=(r?(+(await r.text())||0):0)+1;await c.put('n',new Response(String(n)))}catch(x){}
    try{if(self.navigator.setAppBadge)await self.navigator.setAppBadge(n)}catch(x){}
    await self.registration.showNotification(d.title||'Iglesia Alianza',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{tipo:d.tipo||''}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
