/* Giữ một bản trên máy để mất mạng vẫn mở được. Có mạng thì luôn lấy bản mới trước. */
const C='vuon-tu-vui-2',F=['./','index.html','words.js?v=1','voice.js?v=1','pictures.js?v=1','art.js?v=1','luu.js?v=2','app.js?v=2','config.js','cloud.js?v=2','firebase.js?v=2','icons.json?v=1','voice.mp3?v=1','sentences.mp3?v=1','clap.mp3?v=1','cheer.mp3?v=1','nunito-latin.woff2','nunito-latin-ext.woff2','nunito-vietnamese.woff2','quicksand-latin.woff2','quicksand-latin-ext.woff2','quicksand-vietnamese.woff2','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vuon-tu-vui-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const put=x=>{if(x.ok&&x.status===200){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
 if(/\.(mp3|woff2|png)$|icons\.json$/.test(u.pathname))return e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
 e.respondWith(fetch(r,{cache:'no-cache'}).then(put).catch(()=>caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||caches.match('./'))))});
