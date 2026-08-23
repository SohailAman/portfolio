"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { type FocusState } from "./constellation-types";

const AUTO_ROTATE_SPEED = 0.04;   // rad/s — slower, more elegant
const IDLE_RESUME_MS = 1500;
const DRAG_SENSITIVITY = 0.006;
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Camera radius (distance from origin). FOCUSED is closer than IDLE but no
// longer a 2.2× zoom — kept gentle so the focus panel doesn't visually push
// the rest of the network off-screen.
const FOCUSED_RADIUS = 5.0;
const IDLE_RADIUS = 8.5;

const TMP_VEC = new THREE.Vector3();

type Props = {
  /**
   * The currently hovered node index, or `null`. Owned by the scene
   * (populated by R3F's instancedMesh pointer events) and passed in.
   * The interactions component reads this to decide whether a pointer-up
   * should focus a node or clear an existing focus.
   */
  hovered: number | null;
  /** Called whenever the interactions component changes the focus state. */
  onFocusChange: (f: FocusState) => void;
};

export function ConstellationInteractions({ hovered, onFocusChange }: Props) {
  const [focus, setFocus] = useState<FocusState>(null);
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

  // Mirror `hovered` and `focus` into refs so the long-lived event listeners
  // (set up once below) can read the latest values without re-binding.
  const hoveredRef = useRef(hovered);
  const focusRef   = useRef(focus);
  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);
  useEffect(() => { focusRef.current   = focus;   }, [focus]);
  useEffect(() => { focusedNode.current = focus?.index ?? null; }, [focus]);

  // Sync focus up to the parent (scene composition in Task 9).
  useEffect(() => { onFocusChange(focus); }, [focus, onFocusChange]);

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
      spherical.current.theta -= dx * DRAG_SENSITIVITY;
      spherical.current.phi   -= dy * DRAG_SENSITIVITY;
      // Keep the camera away from the poles to avoid gimbal lock.
      spherical.current.phi = Math.max(0.2, Math.min(Math.PI - 0.2, spherical.current.phi));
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
          setFocus({ index: hoveredRef.current });
        } else if (focusRef.current !== null) {
          // click on empty area exits focus
          setFocus(null);
        }
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocus(null);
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
  }, [gl]);

  // Per-frame: smooth camera to spherical, with auto-rotation when idle.
  useFrame((_, dt) => {
    const idle = performance.now() - lastInput.current > IDLE_RESUME_MS;
    if (idle && focus === null) {
      spherical.current.theta += AUTO_ROTATE_SPEED * dt;
    }
    // Gently orbit closer when focused, pull back when not.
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
