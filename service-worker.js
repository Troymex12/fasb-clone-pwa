// Service worker simples — só cacheia os arquivos estáticos do próprio clone,
// pra permitir "Adicionar à tela inicial" e abrir offline. Nenhuma rede real
// (nenhum fetch pra fora deste site) é feita por este app.
const CACHE_NAME = 'fasb-clone-estudo-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/fasb-logo.png',
  './assets/fasb-logo-white.png',
  './assets/aluno-foto.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
