"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { type FocusState } from "./constellation-types";

const AUTO_ROTATE_SPEED = 0.04;   // rad/s — slow, elegant
const IDLE_RESUME_MS = 1500;
const DRAG_SENSITIVITY = 0.006;
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Camera position is fixed at (0, 0, CAMERA_DISTANCE). The DNA helix
// is a tall vertical structure (height 8.5, radius 1.0) tilted 10°
// around the Z axis. The camera at z=11.5 sits well outside the
// bounding box and shows the structure head-on. The user can drag
// to rotate (theta spins around y, showing the twist; phi tilts the
// whole structure into ellipses).
const CAMERA_DISTANCE = 11.5;
// Keep the camera away from the poles to avoid gimbal lock. With a
// vertical DNA helix, the user can tilt up to ~23° in either
// direction before the helix collapses into a line at the poles.
const PHI_MIN = 0.4;
const PHI_MAX = Math.PI - 0.4;

const TMP_VEC = new THREE.Vector3();

type Props = {
  /**
   * The currently hovered node index, or `null`. Owned by the scene
   * (populated by R3F's sprite pointer events) and passed in.
   */
  hovered: number | null;
  /**
   * The currently focused node, or null. With the DNA helix the
   * camera doesn't move to centre on the focused node — the
   * constellation-nodes effect highlights the node in place.
   */
  focus: FocusState;
  /** Called whenever this controller changes the focus state. */
  onFocusChange: (f: FocusState) => void;
};

export function ConstellationInteractions({
  hovered,
  focus,
  onFocusChange,
}: Props) {
  const { gl, camera } = useThree();

  // Spherical coords around the origin. Only theta + phi are mutated;
  // radius is fixed at CAMERA_DISTANCE because the DNA helix is a
  // bounded structure and the user doesn't need to zoom in/out (the
  // node highlight does the "focus" job).
  const spherical = useRef(new THREE.Spherical(
    CAMERA_DISTANCE,
    Math.PI / 2, // start looking straight at the xy-plane
    0,            // theta = 0 (any starting angle is fine)
  ));
  const drag = useRef({
    active: false,
    lx: 0,
    ly: 0,
    downTime: 0,
    downX: 0,
    downY: 0,
  });
  const lastInput = useRef(performance.now());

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
      // Drag horizontally → spin around y-axis. Drag vertically → tilt
      // (rings become slight ellipses).
      spherical.current.theta -= dx * DRAG_SENSITIVITY;
      spherical.current.phi   -= dy * DRAG_SENSITIVITY;
      spherical.current.phi = Math.max(PHI_MIN, Math.min(PHI_MAX, spherical.current.phi));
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

  // Per-frame: apply spherical to camera position; auto-rotate around
  // y-axis when idle. The DNA helix means no camera centering on
  // focus, no radius lerp — the camera is always at CAMERA_DISTANCE.
  useFrame((_, dt) => {
    // Auto-rotate only after a beat of no input.
    if (focus === null) {
      const idle = performance.now() - lastInput.current > IDLE_RESUME_MS;
      if (idle) {
        spherical.current.theta += AUTO_ROTATE_SPEED * dt;
      }
    }
    spherical.current.radius = CAMERA_DISTANCE;
    TMP_VEC.setFromSpherical(spherical.current);
    camera.position.copy(TMP_VEC);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
