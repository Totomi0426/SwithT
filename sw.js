/* S&T 通知用的 Service Worker：只负责弹系统通知与点击回到页面，不缓存任何资源 */
self.addEventListener('install',()=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    try{
      const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
      for(const c of list){if('focus' in c){try{await c.focus();return;}catch(_){}}}
      if(self.clients.openWindow)await self.clients.openWindow('./index.html');
    }catch(_){}
  })());
});
//（注：内容由AI生成）
