"use client";

/**
 * ConstellationInteractions — grab-to-rotate with spring-back-to-rest.
 *
 * v5 (2026-08-25): The user wanted two things the previous orbit
 * model didn't provide:
 *   1. Rotate the DNA on the X and Y axes (drag horizontally → spin
 *      around Y; drag vertically → tilt around X).
 *   2. Spring back to the initial orientation (X=0, Y=0) when the
 *      user releases the drag.
 *
 * The camera stays fixed at (0, 0, CAMERA_DISTANCE). The structure
 * group is the thing that rotates. When the user releases, an
 * exponential decay (`SPRING_RATE`) brings the rotation back to
 * (0, 0) in ~0.5 s. Click detection (drag < threshold) still works
 * for the focus panel.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { type FocusState } from "./constellation-types";

const DRAG_SENSITIVITY = 0.006;        // rad/px
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Spring-back rate. Slower than the first attempt (was 6.0) so the
// user can clearly see the DNA return to its rest position when they
// release the drag. At 3.5, half-life ≈ 0.20 s and the structure is
// visually settled in roughly 0.9 s.
const SPRING_RATE = 3.5;

// Camera distance — pulled back to fit the taller h=30 helix. At
// FOV=50° and z=37, the visible vertical extent is ~34.5 world units,
// so a 30-unit-tall helix fits with ~2.25 units of margin top and
// bottom. Closer than this and the end rungs clip the top/bottom
// edges of the canvas.
const CAMERA_DISTANCE = 37.0;

type Props = {
  /** Ref to the structure group. We mutate its rotation directly each
   *  frame so the user sees their drag in real time. */
  dnaGroupRef: React.RefObject<THREE.Group | null>;
  hovered: number | null;
  focus: FocusState;
  onFocusChange: (f: FocusState) => void;
};

export function ConstellationInteractions({
  dnaGroupRef,
  hovered,
  focus,
  onFocusChange,
}: Props) {
  const { gl, camera } = useThree();

  // User-driven rotation around the structure's local X and Y axes.
  // We mutate these in pointermove and decay them in useFrame.
  const userRotX = useRef(0);
  const userRotY = useRef(0);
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
      const dy = e.clientY - drag.current.ly;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      // Drag horizontally → spin around y-axis. Drag vertically → tilt
      // around x-axis. (We invert the X delta so dragging right rotates
      // the DNA to the right, which feels like "grabbing and pulling".)
      userRotY.current -= dx * DRAG_SENSITIVITY;
      userRotX.current += dy * DRAG_SENSITIVITY;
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

  // Per-frame: spring-back-to-rest when not dragging, and apply the
  // resulting X/Y rotation to the structure group. Camera is fixed.
  useFrame((_, dt) => {
    if (!drag.current.active) {
      // Exponential decay toward 0. At SPRING_RATE=6, half-life is
      // ~0.12 s; the structure is visually settled in ~0.5 s.
      const decay = Math.exp(-SPRING_RATE * dt);
      userRotX.current *= decay;
      userRotY.current *= decay;
      // Snap to zero when tiny so we don't decay forever.
      if (Math.abs(userRotX.current) < 0.0005) userRotX.current = 0;
      if (Math.abs(userRotY.current) < 0.0005) userRotY.current = 0;
    }
    if (dnaGroupRef.current) {
      dnaGroupRef.current.rotation.x = userRotX.current;
      dnaGroupRef.current.rotation.y = userRotY.current;
    }
    // Camera stays at (0, 0, CAMERA_DISTANCE) looking at origin.
    camera.position.set(0, 0, CAMERA_DISTANCE);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
