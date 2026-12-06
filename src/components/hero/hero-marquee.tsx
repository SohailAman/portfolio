"use client";

import { useEffect, useRef, useState } from "react";
import { TICKER_ITEMS } from "@/lib/data";

/**
 * HeroMarquee — full-width scrolling tech-stack strip.
 *
 * The CSS animation runs continuously, which triggers repaints even when
 * the strip is off-screen. We pause the keyframe via `animation-play-state`
 * while the wrapper is outside the viewport, then resume it when the user
 * scrolls back in. Single-shot IntersectionObserver — no re-attach cost.
 */
export function HeroMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setActive(e.isIntersecting);
      },
      { rootMargin: "0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative z-[2] overflow-hidden border-t border-foreground/6 bg-bg2/70 py-2 backdrop-blur-sm"
    >
      <div
        className="flex gap-8 whitespace-nowrap animate-marquee"
        style={{
          width: "max-content",
          animationPlayState: active ? "running" : "paused",
        }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
          <span
            key={i}
            className="font-mono text-xs text-muted-foreground flex items-center gap-8"
          >
            <span>{t}</span>
            <span className="opacity-20">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
