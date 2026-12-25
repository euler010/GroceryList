// Keeps the app opening even with no signal. Always tries the network first
// so updates show up right away, falling back to the saved copy when offline.
const CACHE = "grocery-v38";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "emoji.json", "icons/paper-towel.svg", "icons/deodorant.svg", "icons/shredded-cheese.svg", "icons/egg.svg", "icons/pepper-jack.svg", "icons/soda-bottle.svg", "icons/black-olive.svg", "icons/window-cleaner.svg", "icons/summer-sausage.svg", "icons/cracker.svg", "icons/candy-pieces.svg", "icons/beef-sticks.svg", "icons/wipes.svg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    // "no-cache" makes the phone check GitHub for a newer copy every time instead of reusing one for up to 10 minutes
    fetch(e.request.url, { cache: "no-cache" })
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
