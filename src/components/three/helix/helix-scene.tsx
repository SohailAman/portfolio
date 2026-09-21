"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";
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
  const [placeBelow, setPlaceBelow] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dnaGroupRef = useRef<THREE.Group>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    setFocus(null);
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("helix:jump", { detail: { group } }));
  }, []);

  useEffect(() => {
    if (!focus) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-helix-panel]")) return;
      setFocus(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [focus]);

  return (
    <div
      ref={wrapperRef}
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
                const rect = wrapperRef.current?.getBoundingClientRect();
                if (rect) {
                  setPanelPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                  const vh = window.innerHeight || document.documentElement.clientHeight;
                  setPlaceBelow(e.clientY < vh * 0.45);
                } else {
                  setPanelPos({ x: e.clientX, y: e.clientY });
                  setPlaceBelow(e.clientY < (window.innerHeight || 800) * 0.45);
                }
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
      <div
        aria-hidden
        onClick={() => setFocus(null)}
        className={cn(
          "absolute inset-0",
          focus ? "pointer-events-auto cursor-pointer" : "pointer-events-none",
        )}
        style={{ zIndex: 5 }}
      />
      <HelixPanel
        focus={focus}
        position={panelPos}
        placeBelow={placeBelow}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}
