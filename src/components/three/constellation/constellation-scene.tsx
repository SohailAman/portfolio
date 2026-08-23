"use client";

import { useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { type FocusState } from "./constellation-types";
import type { Skill } from "@/types";

export function ConstellationScene() {
  // Scene-owned state. R3F pointer events on each sprite (via
  // ConstellationNodes' onHover prop) update `hovered`. The interactions
  // component reads `hovered` as input and writes `focus` (via onFocusChange).
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    setFocus(null);
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("constellation:jump", { detail: { group } }));
  }, []);

  // Click-outside-to-close: when the panel is open, any pointerdown that
  // doesn't land inside the panel clears focus. Two layers of defence:
  //   1. The DOM backdrop in this component (covers the constellation area)
  //   2. A document-level listener for clicks elsewhere on the page
  // The mousedown phase fires before click, so the panel closes before
  // any other click handler runs (e.g. Upwork CTA, legend, etc.).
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
        camera={{ position: [0, 0.4, 8.5], fov: 50 }}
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
          onFocusChange={setFocus}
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
      {/* DOM side panel — always mounted so it can animate out cleanly */}
      <ConstellationPanel
        focus={focus}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}
