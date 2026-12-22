// Minimal service worker: caches the launcher page so the app opens offline-safe.
const CACHE = "upi-ledger-v2";
const FILES = ["./", "./index.html", "./open.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (new URL(e.request.url).origin !== location.origin) return; // Google pages go straight to the network
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
