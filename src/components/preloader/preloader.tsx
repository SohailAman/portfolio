"use client";

/**
 * Preloader — single-screen terminal-style loader.
 *
 *   $ welcome
 *   $ vibedev.sohailaman.com
 *   ──────────────────────────────────────────
 *   → loading
 *   ──────────────────────────────────────────
 *   ████████████░░░░░░░░░░░░░░░░░ 42%
 *
 * One screen, one mount. Progress drives the bar's width directly
 * (no CSS transition that hides the fill behind a slow easing) so
 * the bar tracks the percentage tick-for-tick.
 *
 * When the bar hits 100% the status flips from "loading" to
 * "ready.", then the whole panel fades out and `onDone` fires.
 *
 * The remount guard in PwaBoot (`window.__VIBEDEV_PRELOADER_DONE__`)
 * prevents HMR-driven re-appearances within the same page session.
 */

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const MIN_TOTAL_MS = 1400;
const HOLD_AT_100_MS = 320;
const FADE_MS = 320;
const LERP_K = 0.18;

export function Preloader({ onDone }: { onDone?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let cancelled = false;
    let raf = 0;
    let eventTarget = 0;

    const bumpEvent = (v: number) => {
      if (v > eventTarget) eventTarget = v;
    };

    if (typeof document !== "undefined") {
      if (document.readyState !== "loading") bumpEvent(35);
      if (document.readyState === "complete") bumpEvent(75);
    }

    const onDomLoaded = () => bumpEvent(35);
    const onLoad = () => {
      bumpEvent(75);
      const finish = () => {
        const elapsed = performance.now() - start;
        const remaining = Math.max(0, MIN_TOTAL_MS - elapsed);
        setTimeout(() => bumpEvent(100), remaining);
      };
      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(finish, {
          timeout: MIN_TOTAL_MS,
        });
      } else {
        finish();
      }
    };

    if (typeof document !== "undefined" && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onDomLoaded, { once: true });
    }
    if (typeof window !== "undefined" && document.readyState !== "complete") {
      window.addEventListener("load", onLoad, { once: true });
    }

    const fallback = setTimeout(() => bumpEvent(100), MIN_TOTAL_MS);

    const tick = () => {
      if (cancelled) return;
      const elapsed = performance.now() - start;
      const timeTarget = Math.min(100, (elapsed / MIN_TOTAL_MS) * 100);
      const goal = Math.max(eventTarget, timeTarget);
      setProgress((p) => {
        if (p >= goal) return p;
        const next = p + (goal - p) * LERP_K;
        return next >= 99.95 ? 100 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
    };
  }, []);

  const pct = Math.round(progress);
  const isDone = progress >= 100;
  const status = isDone ? "ready." : "loading";

  useEffect(() => {
    if (!isDone || exiting) return;
    const t = setTimeout(() => setExiting(true), HOLD_AT_100_MS);
    return () => clearTimeout(t);
  }, [isDone, exiting]);

  useEffect(() => {
    if (!exiting) return;
    const t = setTimeout(() => onDone?.(), FADE_MS);
    return () => clearTimeout(t);
  }, [exiting, onDone]);

  return (
    <div
      role="status"
      aria-label="Loading VibeDev"
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center",
        "bg-[var(--color-bg)] transition-opacity",
        exiting ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div className="font-mono text-[12px] sm:text-[13px] tracking-tight select-none w-[min(560px,90vw)] px-2">
        {/* Header — text above */}
        <div className="text-white/45 mb-2">
          <span className="text-white/25">$ </span>welcome
        </div>
        <div className="mb-5">
          <span className="text-white/25">$ </span>
          <span className="text-white">vibedev.sohailaman.com</span>
        </div>
        <div className="text-white/10 mb-5 overflow-hidden whitespace-nowrap">
          ──────────────────────────────────────────────────
        </div>

        {/* Status — single static line, flips to "ready." at 100 */}
        <div className="flex items-center gap-3 mb-5 min-h-[1.2em]">
          <span className="text-[var(--color-teal)] leading-none">→</span>
          <span
            className={cn(
              "transition-colors duration-300",
              isDone ? "text-[var(--color-teal)]" : "text-white/85",
            )}
          >
            {status}
          </span>
          {!isDone && (
            <span className="text-white/35 animate-pulse">...</span>
          )}
        </div>

        <div className="text-white/10 mb-5 overflow-hidden whitespace-nowrap">
          ──────────────────────────────────────────────────
        </div>

        {/* Progress bar — width tracks `progress` directly, no
            CSS transition so the fill is visually obvious. */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-[6px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-teal)] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span
            className={cn(
              "text-[13px] font-mono font-medium tabular-nums shrink-0 min-w-[4ch] text-right transition-colors duration-300",
              isDone ? "text-[var(--color-teal)]" : "text-white/60",
            )}
          >
            {pct}
            <span className="text-white/30">%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
