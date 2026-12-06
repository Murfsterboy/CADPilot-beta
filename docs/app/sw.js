// Offline cache for the browser / installed-on-a-computer version (the Android app serves files
// from the APK itself). The build fills in VERSION and FILES; a new build gets a new cache, so an
// update is picked up the next time the app is opened online.
const VERSION = "7da66ca4c437";
const FILES = ["./","app.js","apple-touch-icon.png","cam-worker.js","fea-worker.js","fonts/sans-bold.json","fonts/sans.json","fonts/serif.json","icon-192.png","icon-512-maskable.png","icon-512.png","icon.svg","index.html","kernel-worker.js","licenses/clipper-BSL.txt","licenses/droid-fonts-Apache-2.0-NOTICE.txt","licenses/opencascade-LGPL-2.1.txt","licenses/replicad-MIT.txt","licenses/three-MIT.txt","manifest.webmanifest","manual.html","occt.wasm","slicer-worker.js","styles.css"];
const CACHE = "cadpilot-" + VERSION;
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
// cache first (works offline, starts fast); the cache is replaced as a whole on each new version
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
});
