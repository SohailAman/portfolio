import { ConstellationScene } from "@/components/three/constellation/constellation-scene";

/**
 * HeroGlobe — placeholder name retained for import stability. Hosts the 3D
 * Constellation (skill network).
 *
 *   • Desktop (lg+): interactive constellation in the RIGHT column.
 *   • Mobile / tablet (<lg): same interactive scene, smaller footprint.
 *
 * The decorative blurs that used to live here were washing the right
 * side of the hero lighter than the left, which made the constellation
 * harder to read against its own backdrop. They've been removed — the
 * inverted mesh gradient in `hero.tsx` already gives the constellation
 * the dark half it needs.
 *
 * No element along the constellation path sets `overflow: hidden`. The
 * user wants the constellation AND its detail panel free to spill into
 * the text column / past the section / off the screen — only natural
 * screen cutoff is acceptable.
 */
export function HeroGlobe() {
  return (
    <>
      {/* Desktop / tablet (lg+): full constellation in the right column.
          `h-full` stretches the wrapper to match the text column's row
          height (the hero grid uses `items-stretch`). The
          `min-h-[480px]` keeps it visible on shorter viewports. The
          `max-h` is a guardrail so the wrapper never grows past the
          viewport — the icons stay readable. */}
      <div className="hidden lg:block h-full">
        <div className="relative w-full h-full min-h-[480px] max-h-[820px] overflow-visible">
          {/* Constellation — overflow visible. The big logo cards and
              the detail panel can spill into the text column / out of
              the section. */}
          <div className="absolute inset-0 overflow-visible">
            <ConstellationScene />
          </div>
        </div>
      </div>

      {/* Mobile (<lg): same interactive scene, smaller footprint. */}
      <div className="lg:hidden relative w-full h-[340px] overflow-visible">
        <ConstellationScene />

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent pointer-events-none"
        />
      </div>
    </>
  );
}
