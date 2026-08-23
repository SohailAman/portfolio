"use client";

import { useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { type FocusState } from "./constellation-types";
import type { Skill } from "@/types";

export function ConstellationScene() {
  // Scene-owned state. R3F pointer events on the InstancedMesh
  // (via ConstellationNodes' onHover prop) update `hovered`. The interactions
  // component reads `hovered` as input and writes `focus` (via onFocusChange).
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    // Close panel + focus
    setFocus(null);
    // Smooth-scroll to the skills section
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Fire a global event the skills tabs component listens to
    window.dispatchEvent(new CustomEvent("constellation:jump", { detail: { group } }));
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full">
      {/* Canvas wraps the R3F children. The DOM panel is a sibling, not a child,
          so it doesn't need the R3F context. */}
      <Canvas
        camera={{ position: [0, 0.4, 8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ overflow: "visible" }}
      >
        {/* Edges first (behind), then nodes (on top) */}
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
      {/* DOM side panel — always mounted so it can animate out cleanly */}
      <ConstellationPanel
        focus={focus}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}

