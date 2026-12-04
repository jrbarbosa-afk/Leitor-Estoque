const CACHE='estoque-1c68131871';
const FILES=["./", "index.html", "manifest.webmanifest", "zxing_reader.wasm", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "libs/html5-qrcode.min.js", "libs/jsQR.js", "libs/xlsx.full.min.js", "libs/zxing-library.min.js", "libs/zxing-wasm-reader.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
