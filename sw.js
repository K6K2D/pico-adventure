const version="94f0b7ee32544e0a",files=["index.html","app.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-384.png","icon-512.png","gc0.webp","gc1.webp","gc2.webp","gs0.webp","gs1.webp","gs2.webp","ge.webp","gp0.webp","gp1.webp","gp2.webp","gp3.webp","gp4.webp","gp5.webp","gp6.webp","bc0.webp","bc1.webp","bc2.webp","bs0.webp","bs1.webp","bs2.webp","be.webp","bp0.webp","bp1.webp","bp2.webp","bp3.webp","bp4.webp","bp5.webp","bp6.webp"]
const prefix='pico-adventure:'+self.registration.scope+':'
const key=prefix+version
const url=file=>new URL(file,self.registration.scope).href
const resources=new Set(files.map(url))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 for(const file of files){
  const fresh=new URL(url(file));fresh.searchParams.set('release',version)
  const response=await fetch(fresh,{cache:'reload'})
  if(!response.ok)throw Error(file+' '+response.status)
  await cache.put(url(file),response)
 }
 await self.skipWaiting()
})()))
self.addEventListener('message',event=>{
 if(event.data==='PICO_VERSION')event.ports[0]?.postMessage(version)
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==key)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const target=new URL(event.request.url)
 target.search='';target.hash=''
 const id=target.href===self.registration.scope?url('index.html'):target.href
 if(resources.has(id))event.respondWith(caches.open(key).then(async cache=>(await cache.match(id))||fetch(event.request)))
})
