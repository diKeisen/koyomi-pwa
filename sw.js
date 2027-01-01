const prefix='koyomi-pwa-'+self.registration.scope+'-'
const name=prefix+'fc045dec1a8f1174'
const files=["index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","assets/index-7rwQCss_.js","assets/index-CC11e3aV.css"].map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(name).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload',credentials:'omit'})))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 url.hash='';url.search=''
 const key=url.href===self.registration.scope||url.href===self.registration.scope+'open.html'?files[0]:url.href
 if(!files.includes(key))return
 event.respondWith((async()=>{
  const cache=await caches.open(name)
  const stored=await cache.match(key)
  if(stored)return stored
  const response=await fetch(key,{credentials:'omit'})
  if(response.ok)await cache.put(key,response.clone())
  return response
 })())
})
