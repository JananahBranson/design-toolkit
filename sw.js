// Offline cache for the Design Toolkit. Bump VERSION after changing any file.
const VERSION = "toolkit-v1";
const FILES = [
  "./", "./index.html", "./hvac.html", "./plumbing.html", "./app.js", "./manifest.webmanifest",
  "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png",
  "./vendor/fonts.css", "./vendor/jspdf.umd.min.js",
  "./vendor/fonts/barlow-latin-400-normal.woff2", "./vendor/fonts/barlow-latin-500-normal.woff2",
  "./vendor/fonts/barlow-latin-600-normal.woff2", "./vendor/fonts/barlow-condensed-latin-500-normal.woff2",
  "./vendor/fonts/barlow-condensed-latin-600-normal.woff2", "./vendor/fonts/ibm-plex-mono-latin-400-normal.woff2",
  "./vendor/fonts/ibm-plex-mono-latin-500-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first, so updates show up when online; cache when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
