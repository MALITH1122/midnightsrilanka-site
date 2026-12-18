/* Midnight Sri Lanka app shell: installable, always loads fresh pages, nothing is cached. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
var OFF='<!doctype html><html lang="si"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | Midnight Sri Lanka</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#000;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="font-size:1.4rem;margin:0 0 10px">You are offline</h1><p style="color:#bbb;margin:0 0 6px">Connect to the internet and open the app again.</p><p style="color:#bbb;margin:0">අන්තර්ජාලයට සම්බන්ධ වෙලා නැවත open කරන්න.</p></div></body></html>';
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(function(){return new Response(OFF,{headers:{'content-type':'text/html;charset=utf-8'}})}));
});
