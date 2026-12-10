/* Offline support: cache-first for the app shell and data; network fallback. */
const VERSION = "v2-202612101912";
const ASSETS = [
  "./", "index.html", "learn.html", "practice.html", "exam.html", "drugs.html", "math.html", "progress.html",
  "assets/css/theme.css", "assets/js/core.js", "assets/js/drugs.js", "assets/js/mathgen.js", "assets/js/practice.js",
  "assets/js/exam.js", "assets/js/home.js", "assets/js/learn.js", "assets/js/progress.js",
  "assets/logo.svg", "assets/icon-192.png", "assets/icon-512.png", "manifest.webmanifest",
  "data/outline.js", "data/drugs.js", "data/bank.js", "data/guides.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Network-first so updates show immediately; fall back to cache when offline.
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
