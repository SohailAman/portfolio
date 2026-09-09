"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { NODES, type FocusState } from "./constellation-types";
import type { Skill } from "@/types";

/** Static tilt of the helix around the Z axis, in degrees. The top of
 *  the DNA leans toward the upper-right corner of the hero column
 *  (positive X, away from the text on the left). 15° is noticeable
 *  without becoming unstable. */
const TILT_DEG = -15;                // negative = top leans RIGHT
const TILT_RAD = (TILT_DEG * Math.PI) / 180;

export function ConstellationScene() {
  // Scene-owned state. R3F pointer events on each sprite (via
  // ConstellationNodes' onHover prop) update `hovered`. The interactions
  // component reads `hovered` as input and writes `focus` (via onFocusChange).
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);
  // Where the panel currently anchors, in scene-wrapper coords. Starts
  // as the click point (so the user sees the panel immediately) and
  // gets replaced by the focused node's projected position once the
  // camera's center-on-node lerp settles. The two-step keeps the panel
  // from drifting during the transition (it was visibly "hunting" with
  // the old per-frame projection approach).
  const [panelPos, setPanelPos] = useState<{ x: number; y: number } | null>(null);
  // Smart-flip: if the click is in the upper portion of the viewport,
  // render the panel BELOW the click instead of above so the user can
  // read it without the panel running off the top of the screen.
  const [placeBelow, setPlaceBelow] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  // Ref to the structure group so the interactions component can apply
  // user-driven X/Y rotation and spring-back-to-rest. The structure is
  // always tilted at TILT_RAD around Z; user rotation is layered on top.
  const dnaGroupRef = useRef<THREE.Group>(null);

  // The skill name shown in the big hover label, derived from hovered.
  const hoveredName = hovered !== null ? NODES[hovered]?.name ?? "" : "";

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
    <div ref={wrapperRef} className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 37], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ overflow: "visible" }}
      >
        {/* Outer group: the user-driven X/Y rotation. Spring-back returns
            this to (0, 0, 0) on release. Inside, the static -15° Z tilt
            keeps the DNA leaning toward the upper-right of the column. */}
        <group ref={dnaGroupRef}>
          <group rotation={[0, 0, TILT_RAD]}>
            {/* Rungs first, nodes on top — the nodes are the "strands"
                of the DNA (chain of skill cards wrapping around the
                helix axis), and the rungs (lines) connect paired
                nodes. No solid tube backbones: the strands are made
                of nodes themselves, as the user asked. */}
            <ConstellationEdges hovered={hovered} focusIndex={focus?.index ?? -1} />
            <ConstellationNodes
              hovered={hovered}
              focus={focus}
              onHover={setHovered}
              onClick={(i, e) => {
                setFocus({ index: i });
                // Convert viewport coords (clientX/Y) to coords relative to the
                // scene wrapper. The panel is absolutely positioned inside this
                // wrapper, so it needs the wrapper-relative point — not the
                // raw viewport point — to land at the click location.
                const rect = wrapperRef.current?.getBoundingClientRect();
                if (rect) {
                  setPanelPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                  // Smart-flip: if the click is in the upper 45% of the viewport,
                  // anchor the panel BELOW the click (18px gap) so the panel
                  // doesn't run off the top. Below that threshold, anchor ABOVE.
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
        <ConstellationInteractions
          dnaGroupRef={dnaGroupRef}
          hovered={hovered}
          focus={focus}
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
      {/* DOM side panel — positioned at the click point, sizes to content.
          placeBelow flips the anchor above/below based on the click Y so
          the panel doesn't always run off the top of the screen. */}
      <ConstellationPanel
        focus={focus}
        position={panelPos}
        placeBelow={placeBelow}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
      {/* Hover label — fixed-position badge at the top of the column
          that shows the currently-hovered skill's name in large,
          readable type. Addresses "you removed the important text":
          every card has its name visible the moment the user hovers
          it, in prominent typography, without needing to click. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20",
          "rounded-md border border-white/20 bg-black/75 px-4 py-2",
          "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.7)] backdrop-blur-md",
          "transition-opacity duration-150",
        )}
        style={{
          opacity: hovered !== null && focus === null ? 1 : 0,
        }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          skill
        </div>
        <div className="font-sans text-[18px] font-semibold leading-tight text-white">
          {hoveredName}
        </div>
      </div>
    </div>
  );
}


