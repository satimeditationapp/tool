// Scope the cache to this GitHub Pages path, even if several apps share a domain.
const prefix='sati-'+self.registration.scope+'-';
const version=prefix+'4316334ae1bf';
const urls=[
  "./app.js",
  "./assets/bold.woff",
  "./assets/bowl.webp",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/maskable.png",
  "./assets/sans.woff",
  "./assets/serif.woff",
  "./assets/willow.webp",
  "./audio/bell.mp3",
  "./audio/cue-00.mp3",
  "./audio/cue-01.mp3",
  "./audio/cue-02.mp3",
  "./audio/cue-03.mp3",
  "./audio/cue-04.mp3",
  "./audio/cue-05.mp3",
  "./audio/cue-06.mp3",
  "./audio/cue-07.mp3",
  "./audio/cue-08.mp3",
  "./audio/cue-09.mp3",
  "./audio/cue-10.mp3",
  "./audio/cue-11.mp3",
  "./audio/cue-12.mp3",
  "./audio/cue-13.mp3",
  "./audio/cue-14.mp3",
  "./audio/cue-15.mp3",
  "./audio/cue-16.mp3",
  "./audio/cue-17.mp3",
  "./content.js",
  "./core.js",
  "./haiku-art.js",
  "./haiku.css",
  "./haiku.js",
  "./icons.js",
  "./index.html",
  "./manifest.webmanifest",
  "./poetry.js",
  "./sati.css"
];
const allowed=new Set(urls.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await Promise.all(urls.map(async file=>{
  const req=new Request(new URL(file,self.registration.scope),{cache:'reload'});
  const r=await fetch(req);
  if(!r.ok||r.redirected||(!file.endsWith('.html')&&r.headers.get('content-type')?.includes('text/html')))throw Error('Cannot prepare '+file);
  await c.put(req,r)
 }));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(!url.href.startsWith(self.registration.scope))return;
 url.search='';url.hash='';
 const key=url.href===self.registration.scope?new URL('index.html',self.registration.scope).href:url.href;
 if(!allowed.has(key))return;
 e.respondWith((async()=>{const c=await caches.open(version);return await c.match(key,{ignoreVary:true})||fetch(req)})());
});

