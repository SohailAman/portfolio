"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { HelixNodes } from "./helix-nodes";
import { HelixEdges } from "./helix-edges";
import { HelixInteractions } from "./helix-interactions";
import { HelixPanel } from "./helix-panel";
import type { FocusState } from "./helix-types";
import type { Skill } from "@/types";

/** Static tilt of the helix around the Z axis, in degrees. */
const TILT_DEG = 18;
const TILT_RAD = (TILT_DEG * Math.PI) / 180;

export function HelixScene() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);
  const [panelPos, setPanelPos] = useState<{ x: number; y: number } | null>(null);
  const dnaGroupRef = useRef<THREE.Group>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    setFocus(null);
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("helix:jump", { detail: { group } }));
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target instanceof Element && target.closest("[data-helix-panel]")) return;
      setFocus(null);
    };
    const onScroll = (event: Event) => {
      // Scrolling the details themselves should keep the panel open.
      if (event.target instanceof Element && event.target.closest("[data-helix-panel]")) return;
      setFocus(null);
      setHovered(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("wheel", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("wheel", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 h-full w-full origin-center lg:-translate-y-[6%] lg:scale-[1.08]"
    >
      <Canvas
        camera={{ position: [0, 0, 46], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <group rotation={[0, 0, TILT_RAD]}>
          <group ref={dnaGroupRef}>
            <HelixEdges hovered={hovered} focusIndex={focus?.index ?? -1} />
            <HelixNodes
              hovered={hovered}
              focus={focus}
              onHover={setHovered}
              onClick={(i, e) => {
                setFocus({ index: i });
                setPanelPos({ x: e.clientX, y: e.clientY });
              }}
            />
          </group>
        </group>
        <HelixInteractions
          dnaGroupRef={dnaGroupRef}
          hovered={hovered}
          focus={focus}
          onFocusChange={setFocus}
        />
      </Canvas>
      <HelixPanel
        focus={focus}
        position={panelPos}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}
