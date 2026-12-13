/* Lili’s Adventure — Pixel Console PWA v1.0.4 */
const BASE = new URL(self.registration.scope);
const PREFIX = 'pixel-lili-pwa:' + BASE.pathname + ':';
const CACHE = PREFIX + 'v1.0.4';
const url = p => new URL(p, BASE).href;
const INDEX = url('index.html');
const SHELL = ['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','pixel-sdk.js','lili-achievements.js','lili-pixel-integration.js','music/adventure.ogg','music/sunny.ogg','music/safe.ogg','music/npc.ogg','music/xd-journey.ogg','music/xd-decisive.ogg','music/xd-explore.ogg','music/xd-minigame.ogg','music/xd-dungeon.ogg','music/xd-prepare.ogg','music/xd-rest.ogg','music/xd-final.ogg','music/xd-ice.ogg','music/xd-title.ogg','music/CREDITOS.txt'].map(url);
const STATIC = new Set(SHELL.filter(x=>x!==INDEX));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));
});
// A new version takes over after older game windows close, so a running game is not interrupted.
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method!=='GET') return;
  const u = new URL(req.url);
  if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname)) return;
  const entry = new URL(INDEX);
  // Navigation fallback only for this game's entrypoint, never for arbitrary pages or authentication routes.
  if(req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===entry.pathname)){
    // Leave query strings (e.g. emulator mode) intact for the browser and never cache their responses.
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(INDEX);
      try {
        const response=await fetch(req);
        if(response.ok && response.headers.get('content-type')?.includes('text/html')) return response;
        if(response.status>=500 && cached) return cached;
        return response;
      } catch(error){if(cached)return cached;return Response.error()}
    })());
    return;
  }
  if(STATIC.has(u.href)) event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached = await cache.match(u.href);
    if(!cached) return fetch(req);
    // Audio elements may request byte ranges; serve them from the offline copy.
    const range = req.headers.get('range');
    if(range && u.pathname.endsWith('.ogg')) {
      const bytes = await cached.arrayBuffer();
      const size = bytes.byteLength;
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      const invalid = () => new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
      if(!match || (!match[1] && !match[2])) return invalid();
      const start = match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]));
      const end = match[1] && match[2] ? Math.min(size-1,Number(match[2])) : size-1;
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||start>end) return invalid();
      return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/ogg','Content-Length':String(end-start+1),'Content-Range':`bytes ${start}-${end}/${size}`,'Accept-Ranges':'bytes'}});
    }
    return cached;
  })());
  // Firebase, Google sign-in, requests with tokens and all other network calls are not cached.
});
