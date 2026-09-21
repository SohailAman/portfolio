"use client";

/**
 * HelixInteractions — horizontal drag-to-rotate the DNA group around Y with
 * spring-back to rest, plus a slow continuous Y auto-rotation.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { type FocusState } from "./helix-types";

const DRAG_SENSITIVITY = 0.006;        // rad/px
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Spring-back rate. Slower than the first attempt (was 6.0) so the
// user can clearly see the DNA return to its rest position when they
// release the drag. At 3.5, half-life ≈ 0.20 s and the structure is
// visually settled in roughly 0.9 s.
const SPRING_RATE = 3.5;
// Auto-rotation rate around the Y axis when the user isn't dragging.
// 0.06 rad/s ≈ one full turn every ~104 s — slow enough to read each
// strand, fast enough to feel "alive" on first paint.
const AUTO_Y_SPEED = 0.06;

// Camera distance — leaves room around the denser h=34 helix so both ends
// remain visible in the desktop hero instead of touching the canvas bounds.
const CAMERA_DISTANCE = 46.0;
const MOBILE_CAMERA_DISTANCE = 36.0;

type Props = {
  /** Ref to the structure group. We mutate its rotation directly each
   *  frame so the user sees their drag in real time. */
  dnaGroupRef: React.RefObject<THREE.Group | null>;
  hovered: number | null;
  focus: FocusState;
  onFocusChange: (f: FocusState) => void;
};

export function HelixInteractions({
  dnaGroupRef,
  hovered,
  focus,
  onFocusChange,
}: Props) {
  const { gl, camera } = useThree();

  // User-driven rotation around the structure's Y axis. The static Z tilt
  // stays on the scene group and cannot be disturbed by pointer movement.
  const userRotY = useRef(0);
  // Auto-rotation accumulator — gets added to userRotY every frame so the
  // DNA structure keeps spinning around its vertical axis.
  const autoY = useRef(0);
  const drag = useRef({
    active: false,
    lx: 0,
    ly: 0,
    downTime: 0,
    downX: 0,
    downY: 0,
  });

  // Mirror `hovered` into a ref so the long-lived event listeners can
  // read the latest value without re-binding.
  const hoveredRef = useRef(hovered);
  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);

  // Pointer / keyboard wiring. Set up ONCE.
  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";

    const onDown = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      drag.current.downTime = performance.now();
      drag.current.downX = e.clientX;
      drag.current.downY = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch { /* no-op */ }
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lx;
      drag.current.lx = e.clientX;
      // Horizontal drag spins around Y. Vertical movement is intentionally
      // ignored so the established helix tilt stays visually consistent.
      userRotY.current -= dx * DRAG_SENSITIVITY;
    };
    const onUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - drag.current.downX, e.clientY - drag.current.downY);
      const dur = performance.now() - drag.current.downTime;
      drag.current.active = false;
      el.style.cursor = "grab";
      try { el.releasePointerCapture(e.pointerId); } catch { /* no-op */ }
      // Detect a click (small move, short duration) — used to open the
      // focus panel on the underlying node. Spring-back-to-rest happens
      // either way; the click just toggles focus.
      const isClick = moved < CLICK_MOVE_THRESHOLD_PX && dur < CLICK_DURATION_THRESHOLD_MS;
      if (isClick) {
        if (hoveredRef.current !== null) {
          onFocusChange({ index: hoveredRef.current });
        } else if (focus !== null) {
          onFocusChange(null);
        }
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFocusChange(null);
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKey);
    };
  }, [gl, focus, onFocusChange]);

  // Per-frame: spring-back-to-rest when not dragging, AND add a slow
  // continuous Y-axis auto-rotation so the DNA keeps spinning even when
  // the user isn't interacting with it. User-driven rotation is layered
  // on top so a drag adds onto (and pauses) the auto-rotation.
  useFrame((_, dt) => {
    if (!drag.current.active) {
      // Exponential decay toward 0. At SPRING_RATE=3.5, half-life is
      // ~0.20 s; the structure is visually settled in roughly 0.9 s.
      const decay = Math.exp(-SPRING_RATE * dt);
      userRotY.current *= decay;
      // Snap to zero when tiny so we don't decay forever.
      if (Math.abs(userRotY.current) < 0.0005) userRotY.current = 0;
      // Auto-rotation: accumulate Y angle. Additive on top of any
      // residual user rotation (which we just decayed to ~0).
      autoY.current += AUTO_Y_SPEED * dt;
    }
    if (dnaGroupRef.current) {
      dnaGroupRef.current.rotation.x = 0;
      dnaGroupRef.current.rotation.y = userRotY.current + autoY.current;
    }
    // Camera stays at (0, 0, CAMERA_DISTANCE) looking at origin.
    const cameraDistance =
      typeof window !== "undefined" && window.innerWidth < 768
        ? MOBILE_CAMERA_DISTANCE
        : CAMERA_DISTANCE;
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
