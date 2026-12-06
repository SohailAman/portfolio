import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/data";
import type { ProjectCategory } from "@/types";

const FILTERS = ["All", ...new Set(PROJECTS.map(({ category }) => category))] as const;

export function ProjectsFilters({
  value,
  onChange,
}: {
  value: "All" | ProjectCategory;
  onChange: (v: "All" | ProjectCategory) => void;
}) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center gap-2">
      {FILTERS.map((f) => {
        const active = value === f;
        const count =
          f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
        return (
          <button
            key={f}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f)}
            className={cn(
              "min-h-10 font-mono text-xs px-3.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
              active
                ? "bg-blue/15 text-blue border border-blue/35"
                : "text-muted-foreground border border-foreground/6 hover:text-foreground hover:border-foreground/20",
            )}
          >
            {f}
            <span className="ml-1.5 text-muted-foreground">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
