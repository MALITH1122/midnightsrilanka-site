/* Midnight Sri Lanka app shell: installable, always loads fresh pages, nothing is cached. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
var OFF='<!doctype html><html lang="si"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | Midnight Sri Lanka</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#000;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="font-size:1.4rem;margin:0 0 10px">You are offline</h1><p style="color:#bbb;margin:0 0 6px">Connect to the internet and open the app again.</p><p style="color:#bbb;margin:0">අන්තර්ජාලයට සම්බන්ධ වෙලා නැවත open කරන්න.</p></div></body></html>';
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(function(){return new Response(OFF,{headers:{'content-type':'text/html;charset=utf-8'}})}));
});

/* phone notifications */
self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Midnight Sri Lanka',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Midnight Sri Lanka',{body:d.body||'',icon:'/assets/icons/icon-192.png',badge:'/assets/icons/icon-192.png',data:{url:d.url||'/quiz/'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||'/quiz/',self.location.origin).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if(l[i].url.indexOf(self.location.origin)===0&&'focus' in l[i]){l[i].navigate(u);return l[i].focus()}}return clients.openWindow(u)}))});
