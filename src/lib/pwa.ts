/**
 * pwa.ts — registers the service worker and exposes the install-prompt
 * event bus. Side-effect free, so safe to import from any client component.
 */

"use client";

export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") return;
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      })
      .catch((err) => {
        console.warn("[PWA] SW registration failed:", err);
      });
  });
}
