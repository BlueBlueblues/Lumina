/* Lumina Offline App Shell Service Worker (v1.2.0)
 * Caches static UI shell so refreshing offline opens the local-first journal cleanly.
 * Never caches /api/* requests.
 */
const CACHE_NAME = "lumina-shell-v1.5.0-20261207-v3";
const CORE_SHELL = [
  "/",
  "/index.html",
  "/assets/7dd63d097f0926a2086c.css?v=20261126-wxz",
  "/assets/af751d4c956b679eafd2.js?v=20261207-v3",
  "/assets/lumina-title-wxz.png",
  "/assets/63e1f09fc0b324422bd8.js",
  "/assets/633ec9112ae35c051bd7.jpg",
  "/recall-assets/workspace.js?v=20261207-oral1",
  "/recall-assets/style.css?v=20261207-oral1",
  "/src/koi_interactive.css?v=20261207-v3",
  "/src/koi_interactive.js?v=20261207-v3",
  "/src/mood-wheel.js?v=20261207-v3",
  "/src/lumina-bridge.js?v=20261202-e2ee",
  "/src/click-effect.css?v=20261206-bafx1",
  "/src/ba-click-fx.js?v=1.3.15",
  "/src/click-effect.js?v=20261206-bafx1",
  "/src/button-ui.css?v=20261207-v3",
  "/src/button-ui.js?v=20261206c",
  "/src/liquid-glass-refract.js?v=20261207-oral1",
  "/src/archive-polish.css?v=20261207-v3",
  "/src/mcp-privacy-panel.js?v=20261206-p0",
  "/src/voice-input.js?v=20261206-er",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_SHELL.map((u) => cache.add(u))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never intercept or cache API calls or range-streamed video
  if (url.pathname.startsWith("/api/") || req.headers.has("range")) return;

  // Navigation requests: network-first, fall back to cached /index.html offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put("/index.html", copy));
          }
          return resp;
        })
        .catch(() => caches.match("/index.html").then((r) => r || caches.match("/"))),
    );
    return;
  }

  // Immutable hashed assets: cache-first
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((resp) => {
            if (resp && resp.ok) {
              const copy = resp.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return resp;
          }),
      ),
    );
    return;
  }

  // JS/CSS modules under /src/ or /recall-assets/: network-first with cache fallback
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return resp;
      })
      .catch(() => caches.match(req)),
  );
});
