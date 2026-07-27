import { cn } from "@/lib/utils";
import type { Skill, SkillGroup } from "@/types";

/** Group styling — color, ring color, dot color */
const GROUP_STYLES: Record<SkillGroup, { color: string; label: string }> = {
  primary:    { color: "#5578F0", label: "Primary Stack" },
  frameworks: { color: "#8B5CF6", label: "Frameworks" },
  styling:    { color: "#22C4CF", label: "Styling" },
  backend:    { color: "#22C55E", label: "Backend" },
  tooling:    { color: "#C48C3A", label: "Tooling" },
  design:     { color: "#F06292", label: "Design" },
  motion:     { color: "#FFD166", label: "Motion & 3D" },
  markup:     { color: "#9CA3AF", label: "Markup" },
};

export function groupStyle(g: SkillGroup) {
  return GROUP_STYLES[g];
}

/** SkillCard — compact pill with a circular meter on the left. */
export function SkillCard({ skill, featured }: { skill: Skill; featured?: boolean }) {
  const g = GROUP_STYLES[skill.group];

  return (
    <div
      className={cn(
        "group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl",
        "border border-white/[0.06] bg-[var(--color-card)]",
        "hover:border-white/20 transition-all",
        featured && "ring-1 ring-[var(--color-blue)]/30 bg-[var(--color-blue)]/[0.04]",
      )}
    >
      {/* Circular meter */}
      <div className="relative w-9 h-9 flex-shrink-0">
        <svg viewBox="0 0 36 36" className="w-9 h-9 -rotate-90">
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke={g.color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${(skill.level / 100) * 88} 88`}
            style={{ filter: `drop-shadow(0 0 4px ${g.color}66)` }}
          />
        </svg>
        <span
          className="absolute inset-0 grid place-items-center font-mono text-[8px] font-semibold"
          style={{ color: g.color }}
        >
          {skill.level}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="font-sans text-[12px] font-medium text-white truncate">
          {skill.name}
        </div>
        <div
          className="font-mono text-[9px] tracking-[0.12em] uppercase truncate"
          style={{ color: `${g.color}aa` }}
        >
          {skill.note ?? g.label}
        </div>
      </div>

      {/* Subtle corner dot */}
      <span
        aria-hidden
        className="w-1 h-1 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ background: g.color, boxShadow: `0 0 6px ${g.color}` }}
      />
    </div>
  );
}
