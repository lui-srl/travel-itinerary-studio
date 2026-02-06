
const CACHE_NAME = 'indonesia-itinerary-v2';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/index.tsx',
  '/manifest.json',
];

// External domains to cache aggressively (images, fonts, maps)
const EXTERNAL_CACHE_DOMAINS = [
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'unpkg.com',
  'esm.sh',
  'images.unsplash.com',
  'picsum.photos',
  'aistudiocdn.com'
];

self.addEventListener('install', event => {
  console.log('[ServiceWorker] Install');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[ServiceWorker] Caching app shell');
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('[ServiceWorker] Activate');
  event.waitUntil(
    caches.keys().then(keyList => {
      return Promise.all(keyList.map(key => {
        if (key !== CACHE_NAME) {
          console.log('[ServiceWorker] Removing old cache', key);
          return caches.delete(key);
        }
      }));
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Strategy 1: Network Only (for Weather API to get fresh data)
  // If network fails, we could fallback to cache if we wanted to show old weather,
  // but for now we let the UI handle the error as designed.
  if (url.origin.includes('api.openweathermap.org')) {
    event.respondWith(fetch(event.request).catch(() => {
        // Optional: Return a fallback JSON if completely offline
        return new Response(JSON.stringify({ error: 'offline' }), { headers: { 'Content-Type': 'application/json' } });
    }));
    return;
  }

  // Strategy 2: Stale-While-Revalidate (for External Images & Assets)
  // Best for things like Unsplash images that might change but we want instant load.
  if (EXTERNAL_CACHE_DOMAINS.some(domain => url.origin.includes(domain))) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache => {
        return cache.match(event.request).then(cachedResponse => {
          const fetchPromise = fetch(event.request).then(networkResponse => {
             // Only cache valid responses
             if(networkResponse && networkResponse.status === 200) {
                cache.put(event.request, networkResponse.clone());
             }
            return networkResponse;
          }).catch(err => {
             console.log('[ServiceWorker] Fetch failed for external asset, returning cached if available');
          });
          return cachedResponse || fetchPromise;
        });
      })
    );
    return;
  }

  // Strategy 3: Cache First, Fallback to Network (for App Shell)
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).then(networkResponse => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      });
    }).catch(() => {
        // Fallback for navigation (HTML)
        if (event.request.mode === 'navigate') {
            return caches.match('/index.html');
        }
    })
  );
});
