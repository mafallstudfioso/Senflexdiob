// v3 : une notification distincte par message
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(clients.claim())});
self.addEventListener('fetch',function(){});
self.addEventListener('push',function(e){
  var d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'SEN FLEX JOB',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:'sfj-'+Date.now(),renotify:true,vibrate:[200,100,200]}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}
    return clients.openWindow('/');
  }));
});
