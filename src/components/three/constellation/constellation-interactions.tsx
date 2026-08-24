"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { type FocusState } from "./constellation-types";

const AUTO_ROTATE_SPEED = 0.04;   // rad/s — slower, more elegant
const IDLE_RESUME_MS = 1500;
const DRAG_SENSITIVITY = 0.006;
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Camera radius (distance from origin). Closer than the previous build so
// the big logo cards feel present and clickable. The hero allows the
// constellation to overflow into the text column, so we don't have to
// keep the whole cluster inside the right-hand canvas frame.
const FOCUSED_RADIUS = 3.6;
const IDLE_RADIUS = 5.0;

const TMP_VEC = new THREE.Vector3();

type Props = {
  /**
   * The currently hovered node index, or `null`. Owned by the scene
   * (populated by R3F's sprite pointer events) and passed in.
   */
  hovered: number | null;
  /**
   * The currently focused node, or null. Passed in so this controller can
   * pause auto-rotation, suppress drag (so the projected panel position
   * stays accurate), and trigger the camera-reset animation on close.
   */
  focus: FocusState;
  /** Called whenever this controller changes the focus state. */
  onFocusChange: (f: FocusState) => void;
};

export function ConstellationInteractions({ hovered, focus, onFocusChange }: Props) {
  const { gl, camera } = useThree();

  // Spherical coords around the origin (radius / theta / phi)
  const spherical = useRef(new THREE.Spherical().setFromVector3(camera.position));
  const lookAt    = useRef(new THREE.Vector3(0, 0, 0));
  const drag = useRef({
    active: false,
    lx: 0,
    ly: 0,
    downTime: 0,
    downX: 0,
    downY: 0,
  });
  const lastInput = useRef(performance.now());
  const focusedNode = useRef<number | null>(null);

  // Reset machinery: when focus is set, capture the current spherical so
  // that closing the panel can smoothly return the camera to exactly where
  // the user was looking when they clicked. A user drag interrupts the
  // reset (sets resetting.current = false in the move handler).
  const resetTarget = useRef<THREE.Spherical | null>(null);
  const resetting = useRef(false);

  // Mirror `hovered` into a ref so the long-lived event listeners can read
  // the latest value without re-binding.
  const hoveredRef = useRef(hovered);
  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);
  useEffect(() => { focusedNode.current = focus?.index ?? null; }, [focus]);

  // Capture click-time spherical on focus, schedule reset on close.
  useEffect(() => {
    if (focus !== null) {
      resetTarget.current = spherical.current.clone();
      resetting.current = false;
    } else if (resetTarget.current) {
      resetting.current = true;
    }
  }, [focus]);

  // Pointer / keyboard wiring. Set up ONCE.
  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";

    const onDown = (e: PointerEvent) => {
      // Suppress drag while a panel is open — keeps the projected panel
      // position accurate (it's locked at click-time) and prevents the user
      // from "losing" the focused node.
      if (focus !== null) return;
      drag.current.active = true;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      drag.current.downTime = performance.now();
      drag.current.downX = e.clientX;
      drag.current.downY = e.clientY;
      lastInput.current = performance.now();
      try { el.setPointerCapture(e.pointerId); } catch { /* no-op */ }
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      lastInput.current = performance.now();
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lx;
      const dy = e.clientY - drag.current.ly;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      spherical.current.theta -= dx * DRAG_SENSITIVITY;
      spherical.current.phi   -= dy * DRAG_SENSITIVITY;
      // Keep the camera away from the poles to avoid gimbal lock.
      spherical.current.phi = Math.max(0.2, Math.min(Math.PI - 0.2, spherical.current.phi));
      // User took over — kill the reset animation.
      resetting.current = false;
    };
    const onUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - drag.current.downX, e.clientY - drag.current.downY);
      const dur = performance.now() - drag.current.downTime;
      drag.current.active = false;
      el.style.cursor = "grab";
      try { el.releasePointerCapture(e.pointerId); } catch { /* no-op */ }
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

  // Per-frame: reset camera on close, auto-rotate when idle, lerp radius
  // toward the focus/idle target.
  useFrame((_, dt) => {
    // Reset animation: smoothly lerp theta+phi back to the click-time view.
    if (resetting.current && resetTarget.current) {
      const t = 1 - Math.pow(0.0001, dt * 2); // ~250ms convergence
      spherical.current.theta += (resetTarget.current.theta - spherical.current.theta) * t;
      spherical.current.phi   += (resetTarget.current.phi   - spherical.current.phi)   * t;
      const dTheta = Math.abs(spherical.current.theta - resetTarget.current.theta);
      const dPhi   = Math.abs(spherical.current.phi   - resetTarget.current.phi);
      if (dTheta < 0.005 && dPhi < 0.005) {
        resetting.current = false;
      }
    } else {
      // Auto-rotate only when idle, no focus, and not resetting.
      const idle = performance.now() - lastInput.current > IDLE_RESUME_MS;
      if (idle && focus === null) {
        spherical.current.theta += AUTO_ROTATE_SPEED * dt;
      }
    }
    // Radius lerp — pulled in on focus, pushed back on close.
    const targetRadius = focusedNode.current !== null ? FOCUSED_RADIUS : IDLE_RADIUS;
    spherical.current.radius = THREE.MathUtils.lerp(
      spherical.current.radius,
      targetRadius,
      0.04,
    );
    TMP_VEC.setFromSpherical(spherical.current);
    camera.position.copy(TMP_VEC);
    camera.lookAt(lookAt.current);
  });

  return null;
}
