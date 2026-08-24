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

export function ConstellationScene() {
  // Scene-owned state. R3F pointer events on each sprite (via
  // ConstellationNodes' onHover prop) update `hovered`. The interactions
  // component reads `hovered` as input and writes `focus` (via onFocusChange).
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);
  // Click position relative to the scene wrapper, captured at click time.
  // The panel anchors here — using the click point directly (not a
  // re-projection) keeps the panel stable while the camera radius lerps
  // from IDLE to FOCUSED. Relative coords (not viewport `clientX/Y`) are
  // required because the panel is `position: absolute` inside this wrapper,
  // which is itself offset from the viewport origin (it sits in the hero's
  // right column, not at (0,0)).
  const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);
  // Smart-flip: if the click is in the upper portion of the viewport,
  // render the panel BELOW the click instead of above so the user can
  // read it without the panel running off the top of the screen. The
  // panel still overflows freely — flip just makes it more often useful.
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
        camera={{ position: [0, 0.4, 5.0], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.75]}
        style={{ overflow: "visible" }}
      >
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
              setClickPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              // Smart-flip: if the click is in the upper 45% of the viewport,
              // anchor the panel BELOW the click (18px gap) so the panel
              // doesn't run off the top. Below that threshold, anchor ABOVE.
              const vh = window.innerHeight || document.documentElement.clientHeight;
              setPlaceBelow(e.clientY < vh * 0.45);
            } else {
              setClickPos({ x: e.clientX, y: e.clientY });
              setPlaceBelow(e.clientY < (window.innerHeight || 800) * 0.45);
            }
          }}
        />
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
        position={clickPos}
        placeBelow={placeBelow}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}


