// Uso sin internet. Al publicar cambios, sube el número de versión.
const V='brinco-2.0.0';
const A=['/','/jugar/','/privacidad/','/manifest.webmanifest','/css/juego.css','/css/portada.css','/fonts/poppins-500.woff','/fonts/poppins-700.woff','/js/app.js','/js/arte.js','/js/estado.js','/js/fondo.js','/js/juegos-base.js','/js/juegos-mas.js','/js/portada.js','/js/sonido.js','/js/util.js','/icons/icono-192.png','/icons/icono-512.png','/icons/apple.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('brinco-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // Red primero para no servir versiones viejas; si no hay conexión, la copia guardada
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?caches.match('/jugar/'):Response.error())))});
