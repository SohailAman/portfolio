"use client";

import { Globe2, Box, Satellite, Moon as MoonIcon, Sparkles, type LucideIcon } from "lucide-react";
import { Scene } from "@/components/three/scene";
import { CONTINENT_STYLE, GLOBE_LABELS } from "@/components/three/globe/globe-types";

type LegendItem = { icon: LucideIcon; label: string; color: string };

const LEGEND: LegendItem[] = [
  { icon: Globe2,    label: "Earth · primary", color: "text-[var(--color-blue)]" },
  { icon: Box,       label: "Continents",      color: "text-[var(--color-teal)]" },
  { icon: Satellite, label: "Satellites",      color: "text-[var(--color-violet)]" },
  { icon: MoonIcon,  label: "Moon",            color: "text-white/60" },
];

/**
 * HeroGlobe — interactive skill solar-system.
 *   • Desktop (lg+): full-bleed interactive globe on the right column
 *   • Mobile/Tablet: pushed off-screen to the right as a background decoration,
 *     so it never crowds the hero copy and the page feels native-app
 */
export function HeroGlobe() {
  return (
    <>
      {/* Desktop: interactive globe */}
      <div className=" lg:block relative w-full h-[560px] overflow-visible">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl pointer-events-none" />

        <div className="relative w-full h-full overflow-visible">
          <Scene />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pointer-events-none">
          {LEGEND.map(({ icon: Icon, label, color }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase ${color}`}
            >
              <Icon size={11} strokeWidth={1.6} />
              {label}
            </span>
          ))}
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

      {/* Mobile / tablet: decorative globe pushed to the right edge of the viewport,
          faded, non-interactive. Pure atmosphere. */}
      <div
        className="lg:hidden relative w-full h-[260px] pointer-events-none overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute top-1/2 -right-[55%] -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-30"
          style={{ filter: "blur(2px)" }}
        >
          <Scene />
        </div>
        <div
          className="absolute top-1/2 -right-[35%] -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[var(--color-blue)]/8 blur-3xl pointer-events-none"
        />
      </div>
    </>
  );
}
