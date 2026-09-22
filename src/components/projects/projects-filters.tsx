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
    <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-center gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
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
              "shrink-0 snap-start font-mono text-[10px] px-3.5 py-1.5 rounded-full transition-colors",
              active
                ? "bg-blue/15 text-blue border border-blue/35"
                : "text-white/45 border border-white/6 hover:text-white/80 hover:border-white/20",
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
