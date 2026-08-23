import { ConstellationScene } from "@/components/three/constellation/constellation-scene";
import { ConstellationLegend } from "@/components/three/constellation/constellation-legend";

/**
 * HeroGlobe — placeholder name retained for import stability. Now hosts the
 * 3D Constellation (skill network) in place of the old Earth-globe.
 *   • Desktop (lg+): interactive constellation on the right column
 *   • Mobile: small decorative cluster in the bottom-right (non-interactive)
 */
export function HeroGlobe() {
  return (
    <>
      <div className="hidden lg:block">
        <div className="relative w-full h-[560px] overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl pointer-events-none" />

          <div className="relative w-full h-full overflow-visible">
            <ConstellationScene />
          </div>
        </div>
        <ConstellationLegend />
      </div>

      {/* Mobile / tablet: decorative cluster, non-interactive */}
      <div
        className="lg:hidden relative w-full h-[240px] pointer-events-none overflow-hidden"
        aria-hidden
      >
        <ConstellationScene />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent pointer-events-none" />
      </div>
    </>
  );
}
