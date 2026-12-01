// English Words Quiz – offline support. Bump V when you upload a new version.
const V = "words-v3";
const CORE = ["./", "./index.html", "./words-bank.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const CDN = /^fonts\.(googleapis|gstatic)\.com$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const keep = res => { if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); } return res; };
  if (url.origin === location.origin) {
    // the game itself: newest version when online, cached copy when offline
    e.respondWith(fetch(req).then(keep).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(m => m || caches.match("./index.html"))));
  } else if (CDN.test(url.hostname)) {
    // fonts: cached after the first online visit
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(keep)));
  }
});
