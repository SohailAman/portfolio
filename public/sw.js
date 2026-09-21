/* VibeDev service worker — minimal offline-first cache.
 *
 * Strategy:
 *   - On install: pre-cache the shell (index + the most-visited static assets).
 *   - On fetch: network-first for HTML, cache-first for everything else.
 *
 * This is intentionally tiny — Next.js renders the route HTML on the
 * server, so the cache primarily accelerates asset hydration on the
 * second visit and provides a graceful "you are offline" fallback
 * (the cached index.html still loads; client-side fetches fall back to
 * whatever is in the cache).
 */

const CACHE = "vibedev-v2";
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];
const CACHEABLE_DESTINATIONS = new Set(["audio", "font", "image", "script", "style"]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => undefined)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // For HTML documents: network first, fall back to cached shell.
  if (req.mode === "navigate" || req.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => undefined);
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("/"))),
    );
    return;
  }

  // Never cache opaque application/data requests. Keep the offline cache
  // limited to static browser assets owned by this portfolio.
  if (!CACHEABLE_DESTINATIONS.has(req.destination)) return;

  // For static assets: cache first, fall back to network.
  event.respondWith(
    caches.match(req).then(
      (cached) =>
        cached ||
        fetch(req).then((res) => {
          const copy = res.clone();
          if (res.ok) {
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => undefined);
          }
          return res;
        }),
    ),
  );
});
