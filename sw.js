const C='ujianku-v9',A=['./','./index.html','./css/style.css?v=1.8','./js/config.js?v=1.8','./js/admin.js?v=1.8','./js/app.js?v=1.8','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin.includes('google'))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
