/**
 * pwa.ts — registers the service worker and exposes the install-prompt
 * event bus. Side-effect free, so safe to import from any client component.
 */

"use client";

export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (!("serviceWorker" in navigator)) return;
  // Vite/NexPWA-style: register the file at /sw.js if it's been built.
  // In Next 16, we can place it under /public so it's served as a static asset.
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .catch((err) => {
        // Service worker is a progressive enhancement — failure is fine.
        console.warn("[PWA] SW registration failed:", err);
      });
  });
}
