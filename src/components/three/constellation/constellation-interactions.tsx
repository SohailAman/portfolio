"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { NODES, type FocusState } from "./constellation-types";

const AUTO_ROTATE_SPEED = 0.04;   // rad/s — slower, more elegant
const IDLE_RESUME_MS = 1500;
const DRAG_SENSITIVITY = 0.006;
const CLICK_MOVE_THRESHOLD_PX = 4;
const CLICK_DURATION_THRESHOLD_MS = 400;
// Camera radius (distance from origin). With the 3-band layout (outer
// band at radius 3.3) and a wide phi scatter, IDLE 9.0 puts the whole
// cluster inside the right column without dwarfing the icons. The
// previous IDLE 7.0 was making the front icons overlap because the
// perspective foreshortening at that close distance was too aggressive.
// FOCUSED 5.5 brings the focused node in close.
const FOCUSED_RADIUS = 5.5;
const IDLE_RADIUS = 9.0;
// Threshold to consider the focus-zoom "settled". Once the camera is
// within this delta of its target spherical, we move the panel from
// the click point to the focused node's projected center.
const SETTLE_EPS = 0.01;

const TMP_VEC = new THREE.Vector3();

type Props = {
  /**
   * The currently hovered node index, or `null`. Owned by the scene
   * (populated by R3F's sprite pointer events) and passed in.
   */
  hovered: number | null;
  /**
   * The currently focused node, or null. Passed in so this controller can
   * pause auto-rotation, suppress drag, trigger the camera-reset on close,
   * and report the focused node's projected screen position so the panel
   * can anchor over it.
   */
  focus: FocusState;
  /** Called whenever this controller changes the focus state. */
  onFocusChange: (f: FocusState) => void;
  /**
   * Called once the focus-zoom lerp has settled. The argument is the
   * focused node's projected position in CSS px relative to the
   * constellation-scene wrapper (NOT viewport coords). The scene uses
   * this to move the panel from the raw click point to the centered
   * node — so the panel always ends up over the focused node.
   */
  onSettledProject?: (xy: { x: number; y: number }) => void;
};

/**
 * Compute the spherical that puts the camera on the anti-podal ray of
 * node `p` (so the node is along the camera's forward direction, and
 * therefore centred in the view). The lookAt stays at the origin, so
 * the other nodes still orbit around the cluster's centre — only the
 * focus target itself snaps to the centre of the frustum.
 */
function sphericalForNode(p: THREE.Vector3, radius: number): THREE.Spherical {
  const v = p.clone().multiplyScalar(-1).normalize();
  const s = new THREE.Spherical();
  s.radius = radius;
  s.phi = Math.acos(Math.max(-1, Math.min(1, v.y)));
  s.theta = Math.atan2(v.x, v.z);
  return s;
}

export function ConstellationInteractions({
  hovered,
  focus,
  onFocusChange,
  onSettledProject,
}: Props) {
  const { gl, camera, size } = useThree();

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
  // Spherical to lerp toward when a node is focused (camera centers on
  // the focused node). Computed in the [focus] effect.
  const focusTarget = useRef<THREE.Spherical | null>(null);
  // True after the focus-zoom lerp converges — the scene uses this to
  // know it's safe to move the panel to the node's projected center.
  const settled = useRef(false);
  // True once we've reported the settled projection for the current
  // focus. Reset when focus changes.
  const reportedSettle = useRef(false);

  // Mirror `hovered` into a ref so the long-lived event listeners can read
  // the latest value without re-binding.
  const hoveredRef = useRef(hovered);
  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);
  useEffect(() => { focusedNode.current = focus?.index ?? null; }, [focus]);

  // When focus changes, set up the target sphericals.
  useEffect(() => {
    if (focus !== null) {
      // Capture the pre-focus spherical so we can return to it on close.
      resetTarget.current = spherical.current.clone();
      // Compute the spherical that centers the focused node in view.
      const node = NODES[focus.index];
      if (node) {
        const p = new THREE.Vector3(...node.position);
        focusTarget.current = sphericalForNode(p, FOCUSED_RADIUS);
      }
      resetting.current = false;
      settled.current = false;
      reportedSettle.current = false;
    } else {
      // Closing the panel — start the reset animation, drop the focus
      // target so per-frame logic falls back to auto-rotation.
      focusTarget.current = null;
      if (resetTarget.current) {
        resetting.current = true;
      }
    }
  }, [focus]);

  // Pointer / keyboard wiring. Set up ONCE.
  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";

    const onDown = (e: PointerEvent) => {
      // Suppress drag while a panel is open — keeps the camera locked on
      // the focused node (and therefore the panel anchor accurate).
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
      // User took over — kill any in-flight reset / focus-zoom so the
      // panel anchor follows whatever the user is doing.
      resetting.current = false;
      settled.current = true;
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

  // Per-frame: focus-zoom / reset / auto-rotate + radius lerp. Once the
  // focus-zoom converges we report the focused node's projected
  // position so the panel can move from the click point to the
  // centered node.
  useFrame((_, dt) => {
    if (focusTarget.current) {
      // Focus mode: lerp theta+phi+radius to the target that centres
      // the focused node in view.
      const t = 1 - Math.pow(0.001, dt); // ~200ms convergence
      const ft = focusTarget.current;
      spherical.current.theta += (ft.theta - spherical.current.theta) * t;
      spherical.current.phi   += (ft.phi   - spherical.current.phi)   * t;
      spherical.current.radius = THREE.MathUtils.lerp(spherical.current.radius, ft.radius, t);
      const dTheta = Math.abs(spherical.current.theta - ft.theta);
      const dPhi   = Math.abs(spherical.current.phi   - ft.phi);
      const dR     = Math.abs(spherical.current.radius - ft.radius);
      if (!settled.current && dTheta < SETTLE_EPS && dPhi < SETTLE_EPS && dR < SETTLE_EPS) {
        settled.current = true;
      }
    } else if (resetting.current && resetTarget.current) {
      // Reset animation: smoothly lerp back to the pre-focus view.
      const t = 1 - Math.pow(0.001, dt); // ~200ms convergence
      spherical.current.theta += (resetTarget.current.theta - spherical.current.theta) * t;
      spherical.current.phi   += (resetTarget.current.phi   - spherical.current.phi)   * t;
      const dTheta = Math.abs(spherical.current.theta - resetTarget.current.theta);
      const dPhi   = Math.abs(spherical.current.phi   - resetTarget.current.phi);
      if (dTheta < 0.005 && dPhi < 0.005) {
        resetting.current = false;
      }
    } else if (focus === null) {
      // Idle: auto-rotate only after a beat of no input.
      const idle = performance.now() - lastInput.current > IDLE_RESUME_MS;
      if (idle) {
        spherical.current.theta += AUTO_ROTATE_SPEED * dt;
      }
    }
    // Radius lerp: pulled in on focus, pushed back on close. Skipped
    // while focusTarget is set (the focus branch owns radius).
    if (!focusTarget.current) {
      const targetRadius = focusedNode.current !== null ? FOCUSED_RADIUS : IDLE_RADIUS;
      spherical.current.radius = THREE.MathUtils.lerp(
        spherical.current.radius,
        targetRadius,
        0.05,
      );
    }
    TMP_VEC.setFromSpherical(spherical.current);
    camera.position.copy(TMP_VEC);
    camera.lookAt(lookAt.current);

    // Once the focus-zoom settles, report the focused node's projected
    // position. We do it on the same frame the lerp converges (and
    // again only when the user hasn't dragged) so the scene can move
    // the panel anchor from the click point to the centered node.
    if (settled.current && !reportedSettle.current && focusTarget.current && onSettledProject) {
      const idx = focus?.index;
      if (idx !== undefined && NODES[idx]) {
        const nodePos = new THREE.Vector3(...NODES[idx].position);
        // Project to NDC, then to canvas-pixel coords. The scene wrapper
        // is the same as the canvas (absolute inset-0), so these are
        // also the panel's parent-relative coords.
        const projected = nodePos.clone().project(camera);
        const halfW = size.width / 2;
        const halfH = size.height / 2;
        const x = projected.x * halfW + halfW;
        const y = -projected.y * halfH + halfH;
        onSettledProject({ x, y });
        reportedSettle.current = true;
      }
    }
  });

  return null;
}
