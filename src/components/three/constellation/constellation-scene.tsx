"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { type FocusState } from "./constellation-types";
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
        camera={{ position: [0, 0, 14.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ overflow: "visible" }}
      >
        {/* Tilted group: the whole DNA helix leans TILT_DEG around Z so
            the structure fills the hero vertically. The auto-rotation
            (theta) still orbits the camera around world Y, so the user
            sees the tilted structure from different sides as it spins. */}
        <group rotation={[0, 0, TILT_RAD]}>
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
        <ConstellationInteractions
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
    </div>
  );
}


