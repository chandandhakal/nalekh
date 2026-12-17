const CACHE='akshar-__VERSION__'
const FILES=__FILES__
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('akshar-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url)
 if(request.method!=='GET'||url.origin!==self.location.origin)return
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).catch(async()=>{
   const exact=await caches.match(url.pathname)
   return exact||caches.match('./index.html')
  }))
 }else if(FILES.some(file=>new URL(file,self.location).pathname===url.pathname)){
  event.respondWith(caches.match(request,{ignoreSearch:true}).then(cached=>cached||fetch(request)))
 }
})
