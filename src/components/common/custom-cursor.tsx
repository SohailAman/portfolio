"use client";

/**
 * CustomCursor — dot + ring with three pieces of behaviour:
 *
 *   1. Default: a small white dot follows the mouse exactly; a
 *      thin-bordered ring trails behind with a soft lag and grows
 *      on hover over `a, button, [data-cursor-hover]`.
 *
 *   2. Click: the dot "stamps" at the click point (it stops
 *      following the mouse until mouseup) and pops a brief
 *      scale animation; the ring "flings" outward in the
 *      direction of mouse velocity and decays back. Net effect:
 *      the dot anchors where you clicked, the ring launches out
 *      to the side.
 *
 *   3. Target mode: when the mouse is over a `[data-cursor-target]`
 *      element, the ring morphs to surround the element (rounded
 *      square, brand-coloured border, sized to the element with a
 *      small padding). The dot stays at the centre of the
 *      element. On leave, the ring returns to its lag trail.
 *
 * Skipped on touch devices (`pointer: coarse`). Respects
 * `prefers-reduced-motion` for the pulse and fling.
 *
 * Implementation notes
 *   - All motion is rAF-driven, no CSS transitions on transform.
 *   - Mouse coords are stored in refs (never setState) so we
 *     don't re-render on every pixel.
 *   - The target box is read from `getBoundingClientRect()` on
 *     every animation frame so layout/scroll changes are picked
 *     up automatically (no extra listeners needed).
 */

import { useEffect, useRef, useState } from "react";

const RING_LAG = 0.22;             // per-frame lerp factor toward target
const RING_LAG_TARGET = 0.32;      // snappier lerp in target mode so the ring feels "attached" to the target
const FLING_DECAY = 0.04;          // fraction of fling remaining after 1 s
const FLING_SPEED_MIN = 0.05;      // px/ms below which we use the default direction
const FLING_MAGNITUDE = 90;        // px the ring launches on a directional click
const FLING_DEFAULT = 22;          // px the ring launches on a stationary click
const CLICK_PULSE_MS = 320;        // total duration of the dot pop
const CLICK_PULSE_AMP = 1.2;       // peak extra scale
const TARGET_PADDING = 6;          // px around the target element
const TARGET_BORDER_RADIUS = 10;   // px when morphed

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // SSR safety: render the JSX always, but skip the imperative setup
  // on touch devices. useState keeps the result stable for hydration.
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!coarse);
    if (coarse) return;
    document.documentElement.classList.add("cursor-none");

    // ── Refs (mutable, no re-renders) ─────────────────────────
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    // Dot "stamps" at the click point until mouseup
    let dotFrozen = false;
    let frozenX = mouseX;
    let frozenY = mouseY;
    // Ring fling impulse (px offset added to the ring's target each frame)
    let flingX = 0;
    let flingY = 0;
    // Click pulse (sec since mousedown; -1 = inactive)
    let pulseT = -1;
    // Recent mouse samples (used to compute the fling direction)
    const samples: { x: number; y: number; t: number }[] = [];
    // Target mode: the element the ring is currently snapping to
    let targetEl: HTMLElement | null = null;
    let raf = 0;
    let lastTick = performance.now();

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      // Always track velocity samples — used by click-fling direction.
      samples.push({ x: e.clientX, y: e.clientY, t: now });
      while (samples.length > 4 || (samples[0] && now - samples[0].t > 120)) {
        samples.shift();
      }
      // Always update mouse coords — the ring's lag target and the
      // click-stamp read from these. (Frozen-dot and target-mode are
      // handled by the tick loop, not by skipping mousemove.)
      if (!dotFrozen) {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }
      // Only write the dot's transform from mousemove when we're NOT in
      // target mode. In target mode, the tick loop positions the dot at
      // the target centre. This is the only thing that should be guarded.
      if (!dotFrozen && !targetEl) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest("a, button, [data-cursor-hover]");
      if (interactive) {
        ring.dataset.hover = "true";
      } else {
        delete ring.dataset.hover;
      }
      // Target mode: any element marked with [data-cursor-target]
      const target = t.closest("[data-cursor-target]") as HTMLElement | null;
      if (target !== targetEl) {
        targetEl = target;
        if (target) {
          ring.dataset.target = "true";
        } else {
          delete ring.dataset.target;
        }
      }
    };

    const onDown = () => {
      // 1. Stamp the dot
      dotFrozen = true;
      frozenX = mouseX;
      frozenY = mouseY;
      dot.dataset.frozen = "true";

      // 2. Compute fling direction from the last few samples
      //    (skipped under prefers-reduced-motion: reduce)
      if (!reduced) {
        if (samples.length >= 2) {
          const oldest = samples[0]!;
          const newest = samples[samples.length - 1]!;
          const dt = Math.max(1, newest.t - oldest.t);
          const vx = (newest.x - oldest.x) / dt;
          const vy = (newest.y - oldest.y) / dt;
          const speed = Math.hypot(vx, vy);
          if (speed > FLING_SPEED_MIN) {
            flingX = (vx / speed) * FLING_MAGNITUDE;
            flingY = (vy / speed) * FLING_MAGNITUDE;
          } else {
            // Stationary click: a small diagonal kick (down-right) reads
            // as a confident "tap" gesture.
            flingX = FLING_DEFAULT;
            flingY = FLING_DEFAULT;
          }
        } else {
          flingX = FLING_DEFAULT;
          flingY = FLING_DEFAULT;
        }
      }

      // 3. Kick the pulse (unless reduced motion)
      if (!reduced) pulseT = 0;
    };

    const onUp = () => {
      dotFrozen = false;
      delete dot.dataset.frozen;
    };

    const tick = () => {
      const now = performance.now();
      const dtRaw = (now - lastTick) / 1000;
      const dt = Math.max(0.001, Math.min(0.1, dtRaw)); // clamp huge frames (tab switch)
      lastTick = now;

      // ── Compute ring target position ────────────────────────
      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = 0;
      let targetH = 0;
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          targetX = rect.left + rect.width / 2;
          targetY = rect.top + rect.height / 2;
          targetW = rect.width + TARGET_PADDING * 2;
          targetH = rect.height + TARGET_PADDING * 2;
        } else {
          // The target is hidden — drop target mode.
          targetEl = null;
          delete ring.dataset.target;
        }
      }

      // Add fling impulse to the ring target (so the ring launches
      // from the current mouse/target position outward).
      const flingTargetX = targetX + flingX;
      const flingTargetY = targetY + flingY;

      // Decay the fling
      const flingDecay = Math.pow(FLING_DECAY, dt);
      flingX *= flingDecay;
      flingY *= flingDecay;
      if (Math.abs(flingX) < 0.1) flingX = 0;
      if (Math.abs(flingY) < 0.1) flingY = 0;

      // Lerp the ring toward the fling target. In target mode we
      // snap faster (snappier) so the ring feels "attached" to the
      // target.
      const lag = targetEl ? RING_LAG_TARGET : RING_LAG;
      ringX += (flingTargetX - ringX) * lag;
      ringY += (flingTargetY - ringY) * lag;

      // ── Render the ring ─────────────────────────────────────
      if (targetEl && targetW > 0) {
        // Target mode: the ring is a rounded rect that surrounds
        // the target. Width / height are inline because they need
        // to match the live bounding box.
        ring.style.width = `${targetW}px`;
        ring.style.height = `${targetH}px`;
        ring.style.borderRadius = `${TARGET_BORDER_RADIUS}px`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        ring.style.opacity = "1";
      } else {
        // Default mode: 32x32 ring (CSS controls size via
        // `data-hover=true` for the bigger hover state).
        ring.style.width = "";
        ring.style.height = "";
        ring.style.borderRadius = "";
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        ring.style.opacity = "";
      }

      // ── Render the dot (with optional click pulse) ──────────
      if (pulseT >= 0) {
        pulseT += dt * 1000;
        const t = Math.min(1, pulseT / CLICK_PULSE_MS);
        // Sin curve gives a clean pop: 1 -> peak -> 1
        const pop = 1 + Math.sin(t * Math.PI) * CLICK_PULSE_AMP;
        dot.style.transform = `translate3d(${frozenX}px, ${frozenY}px, 0) translate(-50%, -50%) scale(${pop})`;
        if (t >= 1) pulseT = -1;
      } else if (dotFrozen) {
        dot.style.transform = `translate3d(${frozenX}px, ${frozenY}px, 0) translate(-50%, -50%)`;
      } else if (targetEl && targetW > 0) {
        // Target mode: the dot snaps to the centre of the target and
        // sits there until the cursor leaves the element — no jitter
        // as the mouse moves within the button.
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      // (Otherwise the onMove handler already positioned the dot at the mouse.)

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[200] w-1.5 h-1.5 rounded-full bg-white mix-blend-difference data-[frozen=true]:opacity-90"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[199] w-8 h-8 rounded-full border border-white/40 mix-blend-difference transition-[width,height,background-color,border-color] duration-200 ease-out data-[hover=true]:w-12 data-[hover=true]:h-12 data-[hover=true]:border-white/80 data-[target=true]:border-[var(--color-blue)]/80 data-[target=true]:bg-[var(--color-blue)]/5"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
