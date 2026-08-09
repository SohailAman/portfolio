"use client";

import { Globe2, Box, Satellite, Moon as MoonIcon, Sparkles } from "lucide-react";
import { Scene } from "@/components/three/scene";
import { CONTINENT_STYLE, GLOBE_LABELS } from "@/components/three/globe/globe-types";

/** HeroGlobe — interactive skill solar-system.
 *  The wireframe globe is the "earth", main skills are the
 *  "states" (labels distributed on a Fibonacci lattice),
 *  satellites are framework additions, and the moon is tooling + markup. */
export function HeroGlobe() {
  const legend: { icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; label: string; color: string }[] = [
    { icon: Globe2,    label: "Earth · primary",  color: "text-[var(--color-blue)]" },
    { icon: Box,       label: "Continents",       color: "text-[var(--color-teal)]" },
    { icon: Satellite, label: "Satellites",       color: "text-[var(--color-violet)]" },
    { icon: MoonIcon,  label: "Moon",             color: "text-white/60" },
  ];

  return (
    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[560px] overflow-visible">
      {/* Ambient glows — positioned outside the canvas bounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl pointer-events-none" />

      <div className="relative w-full h-full overflow-visible">
        <Scene />
      </div>

      {/* Legend + caption */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pointer-events-none">
        {legend.map((l) => {
          const Icon = l.icon;
          return (
            <span
              key={l.label}
              className={`inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase ${l.color}`}
            >
              <Icon size={11} strokeWidth={1.6} />
              {l.label}
            </span>
          );
        })}
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2 px-1 pointer-events-none">
        <span className="font-mono text-[9px] text-white/35 tracking-[0.18em] uppercase flex items-center gap-1.5">
          <Sparkles size={10} strokeWidth={1.6} className="text-[var(--color-teal)]" />
          drag · rotate · explore
        </span>
        <span className="font-mono text-[9px] text-white/35 tracking-[0.18em] uppercase">
          {GLOBE_LABELS.length} skills · {Object.keys(CONTINENT_STYLE).length} continents
        </span>
      </div>
    </div>
  );
}
