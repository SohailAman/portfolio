import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";

/** ProjectCardLarge — featured case-study card with rich detail. */
export function ProjectCardLarge({ project }: { project: Project }) {
  const live = project.url !== "#";
  return (
    <article className="group relative rounded-2xl border border-white/[0.08] bg-[var(--color-card)] overflow-hidden hover:border-[var(--color-blue)]/40 transition-colors">
      <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
        {/* visual */}
        <div className="relative h-[280px] lg:h-auto bg-gradient-to-br from-[#0E1A30] via-[#0B0F1C] to-[#0B0F1C] overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(85,120,240,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(85,120,240,0.18) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              transform: "perspective(700px) rotateX(40deg) translateY(20%) scale(1.4)",
              transformOrigin: "50% 100%",
            }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative">
              <div className="w-36 h-36 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-2xl -rotate-6 group-hover:rotate-0 transition-transform" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-7 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md -translate-y-14 -rotate-3 group-hover:-rotate-1 transition-transform" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-7 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md translate-y-12 rotate-3 group-hover:rotate-1 transition-transform" />
            </div>
          </div>

          <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
            <span className="font-mono text-[9px] text-white/40 tracking-[0.18em] uppercase">
              {project.subtitle}
            </span>
            {project.featured && (
              <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--color-blue)] border border-[var(--color-blue)]/30 bg-[var(--color-blue)]/10 rounded-full px-2.5 py-1">
                ⌑ Featured
              </span>
            )}
          </div>
        </div>

        {/* body */}
        <div className="p-6 lg:p-7 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display font-medium text-white text-[22px] leading-tight tracking-tight">
              {project.title}
            </h3>
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.16em]">
              {project.category}
            </span>
          </div>

          {project.blurb && (
            <p className="font-sans text-[12px] text-white/60 leading-[1.7]">
              {project.blurb}
            </p>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <ul className="flex flex-col gap-1.5 mt-1">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 font-sans text-[11px] text-white/55"
                >
                  <span className="w-1 h-1 rounded-full bg-[var(--color-blue)] mt-1.5 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {/* Impact stats */}
          {project.stats && project.stats.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mt-2 p-3 rounded-lg border border-white/[0.06] bg-[var(--color-bg2)]/40">
              {project.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-mono text-[8px] text-white/40 tracking-[0.18em] uppercase">
                    {stat.label}
                  </span>
                  <span className="font-display font-medium text-white text-[18px] leading-none mt-1">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.tags.map((t) => (
              <Badge
                key={t}
                variant="secondary"
                className="bg-[var(--color-blue)]/10 text-[var(--color-blue)] border border-[var(--color-blue)]/20"
              >
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-3 font-mono text-[9px] text-white/35 uppercase tracking-[0.16em]">
              {project.role && <span>{project.role}</span>}
              {project.duration && (
                <>
                  <span className="opacity-30">·</span>
                  <span>{project.duration}</span>
                </>
              )}
              {project.year && (
                <>
                  <span className="opacity-30">·</span>
                  <span>{project.year}</span>
                </>
              )}
            </div>
            <a
              href={project.url}
              target={live ? "_blank" : undefined}
              rel={live ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--color-blue)] hover:opacity-80 transition-opacity"
            >
              {live ? "Live ↗" : "Brief on request"}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
