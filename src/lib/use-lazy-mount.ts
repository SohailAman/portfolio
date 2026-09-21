"use client";

/**
 * useLazyMount — defer mounting a heavy component until the placeholder
 * enters (or is about to enter) the viewport.
 *
 * Returns `{ ref, ready }`:
 *   • `ref`   — attach to the placeholder div.
 *   • `ready` — flip to `true` once the placeholder has crossed the
 *               `rootMargin`. Stays true after that (one-shot). Safe
 *               to drive `dynamic({ ssr: false })` behind, since the
 *               wrapped component never mounts until ready.
 *
 * If `IntersectionObserver` is unavailable (SSR, very old browsers),
 * the hook resolves immediately so we never strand the user.
 */

import { useEffect, useRef, useState, type RefObject } from "react";

export function useLazyMount<T extends Element = HTMLDivElement>(
  rootMargin = "200px",
): { ref: RefObject<T | null>; ready: boolean } {
  const ref = useRef<T | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e?.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, ready };
}
