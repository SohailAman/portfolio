"use client";

/**
 * PwaBoot — client-only top-level wrapper. Mounts:
 *   • the VibeDev preloader on first paint
 *   • the service-worker registration (progressive enhancement)
 *
 * The PWA install prompt used to live here too, but the user does not
 * want a "Get the native app experience" pill in a developer portfolio
 * — a developer's portfolio is a website, not an app. The component
 * file is kept (unused) so the service-worker registration side of
 * `registerServiceWorker` is still called.
 *
 * Everything here is gated behind a `mounted` flag so SSR markup matches
 * the first client render exactly — no hydration warnings.
 */

import { useEffect, useState } from "react";
import { Preloader } from "@/components/preloader/preloader";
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
    </>
  );
}
