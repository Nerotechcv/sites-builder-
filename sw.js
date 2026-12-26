// Neron Sites service worker — يجعل المواقع قابلة للتثبيت كتطبيق
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;text-align:center;padding:60px 20px" dir="rtl"><h2>لا يوجد اتصال بالإنترنت</h2><p>تأكد من الاتصال وحاول مرة أخرى</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
