import { ConstellationScene } from "@/components/three/constellation/constellation-scene";

/**
 * HeroGlobe — placeholder name retained for import stability. Hosts the 3D
 * Constellation (skill network).
 *
 *   • Desktop (lg+): full interactive constellation in the hero's right
 *     column. The user has explicitly asked for the constellation AND its
 *     detail panel to spill freely — overflow is never clipped here.
 *   • Mobile / tablet (<lg): same interactive scene, sized down via the
 *     scene's level-based sprite scaling + the camera's IDLE radius. Tapping
 *     a node focuses it; the panel anchors over the centered node.
 *
 * No element along the constellation path sets `overflow: hidden`. The
 * decorative blurs live in their own clipped layer so they don't bleed
 * into adjacent sections, but the constellation layer is `overflow-visible`
 * all the way up.
 */
export function HeroGlobe() {
  return (
    <>
      {/* Desktop / tablet (lg+): full constellation in the LEFT column.
          The wrapper uses `h-full` so it stretches to match the text
          column's row height (the hero grid uses `items-stretch`). The
          `min-h-[480px]` keeps it visible on shorter viewports. */}
      <div className="hidden lg:block h-full">
        <div className="relative w-full h-full min-h-[480px] overflow-visible">
          {/* Decorative blurs — clipped to the hero's footprint so they
              don't bleed into other sections. They sit BELOW the
              constellation layer (no z-index) so they never catch clicks. */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl" />
          </div>

          {/* Constellation — overflow visible. The big logo cards and the
              detail panel can spill into the text column / out of the
              section, as the user has repeatedly requested. */}
          <div className="absolute inset-0 overflow-visible">
            <ConstellationScene />
          </div>
        </div>
      </div>

      {/* Mobile (<lg): same interactive scene, smaller footprint. */}
      <div className="lg:hidden relative w-full h-[340px] overflow-visible">
        {/* Constellation only — no decorative blurs on small screens. The
            wrapper itself is overflow-visible, so the focused panel and any
            oversized sprite can extend past the section edge. */}
        <ConstellationScene />

        {/* A subtle fade so the cluster blends into the section below. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent pointer-events-none"
        />
      </div>
    </>
  );
}
