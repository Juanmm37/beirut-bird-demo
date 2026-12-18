// Service worker template – filled in at build time by vite.config.ts.
const CACHE = 'beirut-bird-mxsh0qo6';
const FILES = ["./","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./favicon-64.png","./videos/bowl-part1.mp4","./videos/bowl-part2-nochili.mp4","./videos/bowl-part2.mp4","./assets/index-SVL9IPfE.js","./assets/beirut_bird_logo--aGBMXOe.png","./assets/bowl-B7gMsvZx.jpg","./assets/dm-sans-latin-400-normal-BwCSEQnW.woff","./assets/dm-sans-latin-400-normal-CW0RaeGs.woff2","./assets/dm-sans-latin-500-normal-B9HHJjqV.woff2","./assets/dm-sans-latin-500-normal-Dr3UlScf.woff","./assets/dm-sans-latin-700-normal-CUSSCpQX.woff","./assets/dm-sans-latin-700-normal-DvUfVpUG.woff2","./assets/dm-sans-latin-ext-400-normal-BjWJ59Pq.woff","./assets/dm-sans-latin-ext-400-normal-BtiwyxMk.woff2","./assets/dm-sans-latin-ext-500-normal-BJfUCQsA.woff2","./assets/dm-sans-latin-ext-500-normal-DR84L5F-.woff","./assets/dm-sans-latin-ext-700-normal-BLI3TTWz.woff","./assets/dm-sans-latin-ext-700-normal-CJIcxD6K.woff2","./assets/half-bird-DigfK58r.jpg","./assets/index-CgBLhvOG.css","./assets/platter-DvI_ZhZC.jpg","./assets/playfair-display-cyrillic-600-normal-DbWAkkgN.woff","./assets/playfair-display-cyrillic-600-normal-oLY6jnZ7.woff2","./assets/playfair-display-cyrillic-700-normal-Dk1mTcxf.woff","./assets/playfair-display-cyrillic-700-normal-Dw3uKy19.woff2","./assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","./assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","./assets/playfair-display-latin-700-normal-Bc_1Q1cG.woff","./assets/playfair-display-latin-700-normal-CuDiGg7c.woff2","./assets/playfair-display-latin-ext-600-normal-BumBfC1v.woff","./assets/playfair-display-latin-ext-600-normal-CEjQclLc.woff2","./assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2","./assets/playfair-display-latin-ext-700-normal-D5HUU8GT.woff","./assets/playfair-display-vietnamese-600-normal-BPJkAZPN.woff","./assets/playfair-display-vietnamese-600-normal-ICsRR-qJ.woff2","./assets/playfair-display-vietnamese-700-normal-CaKJSIny.woff2","./assets/playfair-display-vietnamese-700-normal-Cr1rw0mr.woff"];
// Some servers send "Vary: Origin"; module scripts carry an Origin header,
// so without ignoreVary the cached copies would never match when offline.
const MATCH = { ignoreVary: true };

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Pages: always the cached app shell, so it opens with no network.
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./', MATCH).then((hit) => hit || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, MATCH).then((hit) => hit || fetch(req)));
});
