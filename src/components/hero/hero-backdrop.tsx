"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroBackdrop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backdrop = ref.current;
    const hero = backdrop?.closest("section");
    if (!backdrop || !hero) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let lastScroll = window.scrollY;
    let position = 0;
    let velocity = 0;
    const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));

    const step = (now: number) => {
      const dt = Math.min((now - (previous || now - 16)) / 1000, 0.025);
      previous = now;
      velocity += (-position * 200 - velocity * 20) * dt;
      position += velocity * dt;
      if (Math.abs(position) < 0.1 && Math.abs(velocity) < 1) {
        frame = 0;
        previous = 0;
        position = velocity = 0;
        backdrop.style.removeProperty("translate");
        return;
      }
      backdrop.style.translate = "0 " + clamp(position, 10) + "px";
      frame = requestAnimationFrame(step);
    };

    const nudge = (impulse: number) => {
      if (motion.matches || document.hidden) return;
      velocity = clamp(velocity + impulse, 115);
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScroll;
      lastScroll = current;
      if (current >= hero.offsetHeight || Math.abs(delta) > 120) return;
      nudge(clamp(delta, 20) * 1.5);
    };

    const onWheel = (event: WheelEvent) => {
      if (window.scrollY > 1 || event.deltaY >= 0 || event.ctrlKey || event.metaKey ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          (event.target instanceof Element && event.target.closest("[data-helix-panel]"))) return;
      nudge(Math.min(-event.deltaY * 1.3, 80));
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = previous = position = velocity = 0;
      backdrop.style.removeProperty("translate");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    motion.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 z-0">
      <div className="absolute inset-0 opacity-15 dark:opacity-35 grayscale-[45%] fade-bottom">{children}</div>
      <div className="hero-color-wash absolute inset-0" />
    </div>
  );
}
