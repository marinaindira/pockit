// keeps a copy so the app opens offline; newest version wins when online
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/cdnjs|fonts\.g/.test(u.host)))return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('da-v1').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
