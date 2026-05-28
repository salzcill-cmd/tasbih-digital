const CACHE = 'tasbih-v2';
const STATIC = [
  'index.html',
  'style.css',
  'script.js',
  'manifest.json',
];
const CDN = ['https://cdn.tailwindcss.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      c.addAll(STATIC).then(() =>
        Promise.allSettled(
          CDN.map((url) =>
            fetch(url, { mode: 'cors' }).then((r) => {
              if (r.ok) c.put(url, r);
            }).catch(() => {})
          )
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match('index.html').then((r) => r || fetch(e.request))
    );
    return;
  }
  const url = e.request.url;
  if (url.includes('tailwindcss')) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        const fetched = fetch(e.request).then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
          return res;
        }).catch(() => cached);
        return cached || fetched;
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const fetched = fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
