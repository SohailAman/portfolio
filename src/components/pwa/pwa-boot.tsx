"use client";

/**
 * PwaBoot — client-only top-level wrapper. Mounts:
 *   • the VibeDev preloader on first paint
 *   • the PWA install prompt after the preloader dismisses
 *   • the service-worker registration (progressive enhancement)
 *
 * Everything here is gated behind a `mounted` flag so SSR markup matches
 * the first client render exactly — no hydration warnings.
 */

import { useEffect, useState } from "react";
import { Preloader } from "@/components/preloader/preloader";
import { PwaInstallPrompt } from "./pwa-install-prompt";
import { registerServiceWorker } from "@/lib/pwa";

export function PwaBoot() {
  const [mounted, setMounted] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    setMounted(true);
    registerServiceWorker();
  }, []);

  if (!mounted) return null;

  return (
    <>
      {!preloaderDone && <Preloader onDone={() => setPreloaderDone(true)} />}
      {preloaderDone && <PwaInstallPrompt />}
    </>
  );
}
