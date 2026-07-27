"use client";

/**
 * InteractionController — wires pointer events on the canvas to mutate a
 * target group ref. No state in the render path, no re-renders on drag.
 *
 * Behaviour:
 *   - idle: gentle mouse parallax (lerped)
 *   - pointer down: grab → drag → release
 */

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";

export function InteractionController({ target }: { target: React.RefObject<Group | null> }) {
  const drag = useRef({ active: false, lx: 0, ly: 0 });
  const targetEuler = useRef({ x: 0, y: 0 });
  const { gl } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";

    const onDown = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      const t = target.current;
      if (!t) return;
      if (!drag.current.active) {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetEuler.current.y = nx * 0.35;
        targetEuler.current.x = -ny * 0.22;
        return;
      }
      const dx = e.clientX - drag.current.lx;
      const dy = e.clientY - drag.current.ly;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      targetEuler.current.y += dx * 0.006;
      targetEuler.current.x += dy * 0.006;
    };
    const onUp = (e: PointerEvent) => {
      drag.current.active = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* no-op */
      }
      el.style.cursor = "grab";
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gl, target]);

  // continuous idle rotation + parallax smoothing (mutates ref only)
  useFrame((_, dt) => {
    const t = target.current;
    if (!t) return;
    t.rotation.y += dt * 0.045;
    // smooth toward target euler
    t.rotation.x += (targetEuler.current.x - t.rotation.x) * 0.05;
    t.rotation.y += (targetEuler.current.y - t.rotation.y) * 0.05;
  });

  return null;
}
