// Only cache public application files. Never store profile URLs, queries or API responses.
const base = self.registration.scope;
const prefix = 'jinxpil-apps:' + base + ':';
const cacheName = prefix + '17.19.3-1';
const pages = ['index.html','INCY_Tool.html'];
const local = [...pages,...['network','incy'].flatMap(n => [
    'pwa/'+n+'.webmanifest','pwa/'+n+'-192.png','pwa/'+n+'-512.png'
])].map(p=>new URL(p,base).href);
const libs = ['https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js',
              'https://cdnjs.cloudflare.com/ajax/libs/js-yaml/4.1.0/js-yaml.min.js'];
self.addEventListener('install', event => event.waitUntil((async()=>{
    const store = await caches.open(cacheName);
    await store.addAll(local.map(url=>new Request(url,{cache:'reload'})));
    await Promise.allSettled(libs.map(url=>store.add(new Request(url,{credentials:'omit'}))));
    await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
    for (const key of await caches.keys()) if (key.startsWith(prefix) && key!==cacheName) await caches.delete(key);
    await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method!=='GET') return;
    const url = new URL(req.url);
    if (req.mode==='navigate') url.search='';
    const key = url.href===base ? local[0] : url.href;
    if (!local.includes(key) && !libs.includes(key)) return;
    event.respondWith((async()=>{
        const store=await caches.open(cacheName);
        const saved=await store.match(key);
        if (saved && libs.includes(key)) return saved;
        try {
            const response=await fetch(req,req.mode==='navigate'?{cache:'no-cache'}:{});
            if (response.ok && !response.redirected && !new URL(req.url).search)
                await store.put(key,response.clone()).catch(()=>{});
            return response;
        } catch (e) {
            if (saved) return saved;
            throw e;
        }
    })());
});
