const CACHE='aptitude25-root-v100';
const FILES=['./','index.html','gloss.js?v=3','admin.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Great+Vibes&family=Noto+Sans+Telugu:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>Promise.all(LIBS.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aptitude25-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    if(!u.pathname.startsWith(new URL('./',location).pathname))return;
    e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache'})).then(r=>{const cp=r.clone();if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
  }else if(/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res})));
  }
});
self.addEventListener('push',e=>{const h=new Date(Date.now()+330*60000).getUTCHours();
  const te=false,am=h<12;
  const title=am?'📝 Today\'s papers are ready':'⏰ Exam reminder';
  const body=am?'Arithmetic and History papers for today are ready. Write your exam now! · నేటి పేపర్లు సిద్ధం – ఇప్పుడే రాయండి!':'You have not finished today\'s exam yet. Write it before midnight! · నేటి పరీక్ష ఇంకా పూర్తి కాలేదు – అర్ధరాత్రి లోపు రాయండి!';
  e.waitUntil(self.registration.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:'ad25-exam',renotify:true,data:{url:'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w)return w.focus()}return clients.openWindow('./')}))});
