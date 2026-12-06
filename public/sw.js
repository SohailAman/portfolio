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

const CACHE_PREFIX = "vibedev-";
const CACHE = `${CACHE_PREFIX}v4`;
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];
const CACHEABLE_DESTINATIONS = new Set(["audio", "font", "image", "script", "style"]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => undefined)),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    }),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // For HTML documents: network first, fall back to cached shell.
  if (req.mode === "navigate" && url.pathname === "/") {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        try {
          const response = await fetch(req);
          if (response.ok) await cache.put("/", response.clone()).catch(() => undefined);
          return response;
        } catch {
          return (await cache.match("/")) || Response.error();
        }
      }),
    );
    return;
  }

  // Never cache opaque application/data requests. Keep the offline cache
  // limited to static browser assets owned by this portfolio.
  if (!CACHEABLE_DESTINATIONS.has(req.destination)) return;

  // For static assets: cache first, fall back to network.
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const response = await fetch(req);
      if (response.ok) await cache.put(req, response.clone()).catch(() => undefined);
      return response;
    }),
  );
});
