/* MSME Khata offline shell. Pre-caches the app pages on install and keeps them fresh when online. */
var V='msmekhata-v4';
var PRE=['./','./ME%20Trading%20Khata.html','./ME%20Service%20Khata.html','./ME%20Mfg%20Khata.html','./manifest-trading.json','./manifest-service.json','./manifest-mfg.json','./icon-trading-192.png','./icon-trading-512.png','./icon-service-192.png','./icon-service-512.png','./icon-mfg-192.png','./icon-mfg-512.png'];
self.addEventListener('install',function(e){ self.skipWaiting(); e.waitUntil(caches.open(V).then(function(c){ return Promise.all(PRE.map(function(u){ return c.add(u).catch(function(){}); })); })); });
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET') return;
  var u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
    var net=fetch(r).then(function(res){ if(res&&res.ok) c.put(r,res.clone()); return res; }).catch(function(){ return hit; });
    return hit||net;
  });}));
});
