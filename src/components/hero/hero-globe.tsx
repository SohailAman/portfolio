import { ConstellationScene } from "@/components/three/constellation/constellation-scene";

/**
 * HeroGlobe — placeholder name retained for import stability. Now hosts the
 * 3D Constellation (skill network) in place of the old Earth-globe.
 *   • Desktop (lg+): interactive constellation on the right column
 *   • Mobile: small decorative cluster in the bottom-right (non-interactive)
 *
 * IMPORTANT: this wrapper uses `overflow-visible` everywhere. The user has
 * explicitly asked for the constellation AND its detail panel to be free
 * to spill into the hero's text column and beyond — clipping is not
 * acceptable. The decorative blurs live in their own `overflow-hidden`
 * layer so they don't bleed out, but the constellation layer never clips.
 */
export function HeroGlobe() {
  return (
    <>
      <div className="hidden lg:block">
        <div className="relative w-full h-[560px] overflow-visible">
          {/* Decorative blurs — clipped to the hero's footprint so they
              don't bleed into other sections, but kept off the
              constellation layer. */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl" />
          </div>

          {/* Constellation — overflow visible. The big logo cards and the
              detail panel can spill into the text column / out of the
              section as the user has requested. */}
          <div className="absolute inset-0 overflow-visible">
            <ConstellationScene />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: decorative cluster, non-interactive.
          On small screens we DO clip — there's no room to let the
          constellation overflow. */}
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
