// Add this to the urlsToCache array
const urlsToCache = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  // ... other URLs
];

// Update the fetch event to handle offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        
        // If the request is for a page, show the offline page
        if (event.request.mode === 'navigate') {
          return caches.match('/offline.html');
        }
        
        // Otherwise, try the network
        return fetch(event.request);
      })
  );
});