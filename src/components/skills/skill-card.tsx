import { cn } from "@/lib/utils";
import type { Skill, SkillGroup } from "@/types";

/** Group styling — color, ring color, dot color */
const GROUP_STYLES: Record<SkillGroup, { color: string; label: string }> = {
  primary:    { color: "var(--color-blue)", label: "Primary Stack" },
  frameworks: { color: "var(--color-teal)", label: "Frameworks" },
  styling:    { color: "var(--color-teal)", label: "Styling" },
  backend:    { color: "var(--color-teal)", label: "Backend" },
  tooling:    { color: "var(--color-teal)", label: "Tooling" },
  design:     { color: "var(--color-teal)", label: "Design" },
  motion:     { color: "var(--color-teal)", label: "Motion & 3D" },
  markup:     { color: "var(--color-teal)", label: "Markup" },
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
        "group relative flex items-center gap-2 px-3 py-2 sm:gap-3 sm:px-3.5 sm:py-2.5 rounded-xl",
        "border border-foreground/6 bg-card",
        "hover:border-foreground/20 transition-all",
        featured && "ring-1 ring-blue/30 bg-blue/4",
      )}
    >
      {/* Circular meter */}
      <div className="relative w-9 h-9 shrink-0">
        <svg viewBox="0 0 36 36" className="w-9 h-9 -rotate-90">
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="var(--border)"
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
            style={{ filter: `drop-shadow(0 0 4px color-mix(in srgb, ${g.color} 40%, transparent))` }}
          />
        </svg>
        <span
          className="absolute inset-0 grid place-items-center font-mono text-xs font-semibold"
          style={{ color: g.color }}
        >
          {skill.level}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="font-sans text-sm font-medium text-foreground truncate">
          {skill.name}
        </div>
        <div
          className="font-mono text-xs tracking-[0.12em] uppercase truncate"
          style={{ color: `${g.color}` }}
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
