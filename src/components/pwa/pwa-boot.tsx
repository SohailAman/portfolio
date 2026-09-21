"use client";

/**
 * PwaBoot — top-level wrapper that mounts the preloader and
 * registers the service worker for offline caching.
 *
 * The remount guard: once the preloader has fired `onDone` we set a
 * flag on `window`. If `PwaBoot` re-mounts later (HMR, dev refresh,
 * parent re-render), the new instance reads the flag and skips the
 * preloader entirely. The flag is reset by a real page reload
 * (Ctrl/Cmd+R), so a fresh visit still gets the preloader.
 */

import { useEffect, useState } from "react";
import { Preloader } from "@/components/preloader/preloader";
import { registerServiceWorker } from "@/lib/pwa";

declare global {
  interface Window {
    __VIBEDEV_PRELOADER_DONE__?: boolean;
  }
}

const FLAG = "__VIBEDEV_PRELOADER_DONE__";

function readFlag(): boolean {
  if (typeof window === "undefined") return false;
  return window[FLAG] === true;
}

export function PwaBoot() {
  const [done, setDone] = useState(readFlag);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      registerServiceWorker();
    }
  }, []);

  if (done) return null;

  return (
    <Preloader
      onDone={() => {
        if (typeof window !== "undefined") window[FLAG] = true;
        setDone(true);
      }}
    />
  );
}
