const cacheName = 'cache-offline-v1';
const filesOffline = [
    '/',
    '/index.html',
    '/pages/electronica.html',
    '/pages/limpieza.html',
    '/main.js',
    '/manifest.webmanifest'
];

self.addEventListener('install', e => {
    console.log('Service Worker: Instalado');
    e.waitUntil(
        caches.open(cacheName)
        .then(cache => {
            return cache.addAll(filesOffline);
        })
    );
});

self.addEventListener('fetch', event => {

        if(event.request.mode === 'navigate'){
            event.respondWith(
                fetch(event.request)
                .catch(() => {
                    return caches.open(cacheName)
                    .then(cache => {
                        return cache.match(event.request);
                    });
                })
            );
        }
    });