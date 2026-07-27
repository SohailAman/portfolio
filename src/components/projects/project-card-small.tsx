import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** ProjectCardSmall — used in the grid below the featured card. */
export function ProjectCardSmall({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const live = project.url !== "#";
  return (
    <a
      href={project.url}
      target={live ? "_blank" : undefined}
      rel={live ? "noopener noreferrer" : undefined}
      style={{ animationDelay: `${index * 60}ms` }}
      className={cn(
        "group relative block rounded-xl border border-white/[0.06] bg-[var(--color-card)]",
        "overflow-hidden hover:border-[var(--color-blue)]/30 transition-all h-full",
        "animate-fade-up",
      )}
    >
      <div className="relative h-[140px] bg-gradient-to-br from-[#0E1A30] via-[#0B0F1C] to-[#0B0F1C] overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity"
          style={{
            backgroundImage:
              "linear-gradient(rgba(85,120,240,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(85,120,240,0.18) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            transform: "perspective(500px) rotateX(45deg) translateY(20%) scale(1.6)",
            transformOrigin: "50% 100%",
          }}
        />
        {/* hover scan line */}
        <div
          aria-hidden
          className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-blue)]/70 to-transparent -translate-y-2 group-hover:translate-y-[160px] transition-transform duration-700"
        />

        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <span className="font-mono text-[8px] text-white/40 tracking-[0.16em] uppercase">
            {project.year ?? ""}
          </span>
          {project.featured && (
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-blue)] shadow-[0_0_8px_var(--color-blue)]" />
          )}
        </div>

        {/* hovering project name overlay */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="font-mono text-[9px] text-white/70 tracking-[0.16em] uppercase">
            {live ? "↗ open case" : "▸ brief on request"}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display font-medium text-white text-[12px] leading-tight group-hover:text-[var(--color-blue)] transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-[8px] text-white/30 uppercase tracking-[0.14em]">
            {project.category}
          </span>
        </div>
        <p className="font-mono text-[9px] text-white/40 mt-1 truncate">
          {project.subtitle}
        </p>
        {project.blurb && (
          <p className="font-sans text-[10px] text-white/45 mt-2 line-clamp-2">
            {project.blurb}
          </p>
        )}

        <div className="flex flex-wrap gap-1 mt-3">
          {project.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-mono text-[8px] px-1.5 py-[1px] rounded border border-white/10 text-white/55"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
