/**
 * Register the service worker on production builds.
 */

"use client";

export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") return;
  if (!("serviceWorker" in navigator)) return;

  void navigator.serviceWorker
    .register("/sw.js", { scope: "/", updateViaCache: "none" })
    .catch((error: unknown) => console.warn("[PWA] SW registration failed:", error));
}
