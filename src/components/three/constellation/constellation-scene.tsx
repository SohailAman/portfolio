"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { NODES, type FocusState } from "./constellation-types";
import type { Skill } from "@/types";

/** Lives inside the Canvas so it can use `useThree` + `useFrame`. Each
 *  frame, if a node is focused, project its world position to screen space
 *  and forward the result up to the scene via a callback (only when the
 *  position has actually changed, to avoid pointless re-renders). */
function NodeProjector({
  index,
  onProject,
}: {
  index: number | null;
  onProject: (pos: { x: number; y: number } | null) => void;
}) {
  const { camera, size } = useThree();
  const last = useRef<{ x: number; y: number } | null>(null);

  useFrame(() => {
    if (index === null) {
      if (last.current !== null) {
        last.current = null;
        onProject(null);
      }
      return;
    }
    const node = NODES[index];
    const v = new THREE.Vector3(
      node.position[0],
      node.position[1],
      node.position[2],
    );
    v.project(camera);
    const x = (v.x * 0.5 + 0.5) * size.width;
    const y = (-v.y * 0.5 + 0.5) * size.height;
    const prev = last.current;
    if (!prev || Math.abs(prev.x - x) > 0.5 || Math.abs(prev.y - y) > 0.5) {
      const next = { x, y };
      last.current = next;
      onProject(next);
    }
  });

  return null;
}

export function ConstellationScene() {
  // Scene-owned state. R3F pointer events on each sprite (via
  // ConstellationNodes' onHover prop) update `hovered`. The interactions
  // component reads `hovered` as input and writes `focus` (via onFocusChange).
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);
  // The focused node's projected screen position — the panel anchors here.
  const [panelPos, setPanelPos] = useState<{ x: number; y: number } | null>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    setFocus(null);
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("constellation:jump", { detail: { group } }));
  }, []);

  // Click-outside-to-close: any pointerdown that doesn't land inside the
  // panel clears focus. The mousedown phase fires before click, so the panel
  // closes before any other click handler runs (e.g. Upwork CTA, legend).
  useEffect(() => {
    if (!focus) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-constellation-panel]")) return;
      setFocus(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [focus]);

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0.4, 6.5], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ overflow: "visible" }}
      >
        <ConstellationEdges hovered={hovered} focusIndex={focus?.index ?? -1} />
        <ConstellationNodes
          hovered={hovered}
          focus={focus}
          onHover={setHovered}
          onClick={(i) => setFocus({ index: i })}
        />
        <ConstellationInteractions
          hovered={hovered}
          focus={focus}
          onFocusChange={setFocus}
        />
        <NodeProjector
          index={focus?.index ?? null}
          onProject={setPanelPos}
        />
      </Canvas>
      {/* Backdrop: when the focus panel is open, this invisible layer sits
          between the canvas and the panel and captures any click that misses
          the panel or a node, closing the focus state. Sits BELOW the panel's
          z-10 so the panel itself stays clickable (close button, etc.). */}
      <div
        aria-hidden
        onClick={() => setFocus(null)}
        className={cn(
          "absolute inset-0",
          focus ? "pointer-events-auto cursor-pointer" : "pointer-events-none",
        )}
        style={{ zIndex: 5 }}
      />
      {/* DOM side panel — positioned at the click point, sizes to content */}
      <ConstellationPanel
        focus={focus}
        position={panelPos}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}

