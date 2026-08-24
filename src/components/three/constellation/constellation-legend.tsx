import { Network, Layers, MousePointerClick, Move } from "lucide-react";
import { SKILLS } from "@/lib/data";

export function ConstellationLegend() {
  const total = SKILLS.length;
  return (
    <div className="mt-3 flex flex-col gap-2 pointer-events-none">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-blue)]">
          <Network size={11} strokeWidth={1.6} />
          Network · {total} skills
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-teal)]">
          <Layers size={11} strokeWidth={1.6} />
          8 groups
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-violet)]">
          <Move size={11} strokeWidth={1.6} />
          drag · orbit
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-white/60">
          <MousePointerClick size={11} strokeWidth={1.6} />
          click · focus
        </span>
      </div>
    </div>
  );
}
