// Сервис Запчасти — ilova sifatida o'rnatish uchun xizmat skripti.
// Har doim internetdan yangi versiya olinadi (eski versiya qolib ketmasin);
// internet bo'lmasa — oxirgi saqlangan sahifa ochiladi. Ma'lumotlar (Supabase) keshlanmaydi.
const CACHE = 'sz-shell-v2';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.add('./')).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return; // faqat sahifaning o'zi
  // HTTP keshni chetlab o'tib, har doim serverdan tekshiriladi (yangi versiya darhol ochiladi)
  e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)).catch(() => {}); return res; })
    .catch(() => caches.match('./').then(m => m || new Response('Нет подключения к интернету', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))));
});
