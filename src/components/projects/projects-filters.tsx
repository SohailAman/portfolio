import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/data";
import type { ProjectCategory } from "@/types";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Next",
  "React",
  "PWA",
  "Dashboard",
  "Landing",
  "Electron",
  "AI",
];

export function ProjectsFilters({
  value,
  onChange,
}: {
  value: "All" | ProjectCategory;
  onChange: (v: "All" | ProjectCategory) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {FILTERS.map((f) => {
        const active = value === f;
        const count =
          f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
        return (
          <button
            key={f}
            type="button"
            onClick={() => onChange(f)}
            className={cn(
              "font-mono text-[10px] px-3.5 py-1.5 rounded-full transition-colors",
              active
                ? "bg-[var(--color-blue)]/15 text-[var(--color-blue)] border border-[var(--color-blue)]/35"
                : "text-white/45 border border-white/[0.06] hover:text-white/80 hover:border-white/20",
            )}
          >
            {f}
            <span className="ml-1.5 text-white/30">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
