"use client";

/**
 * useInView — fire-once IntersectionObserver hook.
 *
 * Returns a ref + a boolean that's `true` once the element has been at least
 * once visible. Stays true after that — components unmount and remount as
 * the user scrolls anyway, so we don't need to "un-view".
 *
 * Use case: apply scroll-triggered fade-ins to sections without making
 * them lag the initial paint (the element starts hidden via CSS `.reveal`).
 */

import { useEffect, useRef, useState, type RefObject } from "react";

export function useInView<T extends Element = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
  once = true,
): { ref: RefObject<T | null>; inView: boolean } {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // SSR / unsupported — just reveal immediately
      setInView(true);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      if (e.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, options);

    io.observe(el);
    return () => io.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}
