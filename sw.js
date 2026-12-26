/* MSME Khata offline shell. Pre-caches the app pages on install and keeps them fresh when online. */
var V='msmekhata-v24';
var PRE=['./','./ME%20Trading%20Khata.html','./ME%20Service%20Khata.html','./ME%20Mfg%20Khata.html','./manifest-trading.json','./manifest-service.json','./manifest-mfg.json','./icon-trading-192.png','./icon-trading-512.png','./icon-service-192.png','./icon-service-512.png','./icon-mfg-192.png','./icon-mfg-512.png'];
self.addEventListener('install',function(e){ self.skipWaiting(); e.waitUntil(caches.open(V).then(function(c){ return Promise.all(PRE.map(function(u){ return c.add(u).then(function(){ return null; },function(err){ return u; }); })).then(function(f){ f=f.filter(Boolean); if(f.length){ console.error('MSME Khata SW: files NOT cached (missing on server?):',f.join(', ')); return self.clients.matchAll().then(function(cl){ cl.forEach(function(x){ x.postMessage({type:'precache-failed',files:f}); }); }); } }); })); });
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET') return;
  var u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
    var net=fetch(r).then(function(res){ if(res&&res.ok) c.put(r,res.clone()); return res; }).catch(function(){ return hit||(r.mode==='navigate'?caches.match(r.url.split('?')[0].split('#')[0],{ignoreSearch:true}).then(function(x){ return x||new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:24px"><h3>Offline</h3><p>इस ऐप का पेज अभी सेव नहीं है। एक बार इंटरनेट चालू करके ऐप खोलें।<br>This app page is not saved yet. Open the app once while online.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}}); }):undefined); });
    return hit||net;
  });}));
});
