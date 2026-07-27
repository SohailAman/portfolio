import { Scene } from "@/components/three/scene";

/** HeroGlobe — the right column: interactive globe inside a contained frame. */
export function HeroGlobe() {
  return (
    <div className="relative h-[440px] sm:h-[480px] lg:h-[560px] w-full">
      {/* Soft corner glows */}
      <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-[var(--color-blue)]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full bg-[var(--color-violet)]/20 blur-3xl pointer-events-none" />

      <div className="relative w-full h-full">
        <Scene />
      </div>

      {/* corner caption */}
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
        <span className="font-mono text-[9px] text-white/40 tracking-[0.18em] uppercase">
          drag · the · globe
        </span>
        <span className="font-mono text-[9px] text-white/40 tracking-[0.18em] uppercase">
          16 skills · live
        </span>
      </div>
    </div>
  );
}
