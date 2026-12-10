import { ProjectVisual } from "./project-visual";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

/** ProjectCardLarge — featured case-study card with rich detail. */
export function ProjectCardLarge({ project }: { project: Project }) {
  const external = project.url.startsWith("https://");
  return (
    <article id={`work-${project.id}`} className="group relative scroll-mt-6 rounded-2xl border border-foreground/8 bg-card overflow-hidden hover:border-blue/40 transition-colors">
      <div className={`relative grid grid-cols-1 ${project.cover ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        {project.cover && <ProjectVisual cover={project.cover} title={project.title} featured />}

        {/* body */}
        <div className="card-inset flex flex-col gap-2.5 sm:gap-3">
          <div className="flex flex-col items-start gap-2 min-[420px]:flex-row min-[420px]:items-baseline min-[420px]:justify-between">
            <h3 className="font-display font-medium text-foreground text-[22px] leading-tight tracking-tight">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
              {project.category}
            </span>
          </div>

          <p className="font-mono text-xs text-muted-foreground">{project.subtitle}</p>

          {project.blurb && (
            <p className="font-sans text-sm text-muted-foreground leading-[1.7]">
              {project.blurb}
            </p>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 font-sans text-xs text-muted-foreground"
                >
                  <span className="w-1 h-1 rounded-full bg-blue mt-1.5 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {/* Impact stats */}
          {project.stats && project.stats.length > 0 && (
            <div className="grid grid-cols-1 gap-2 rounded-lg border border-foreground/6 bg-bg2/40 p-2.5 sm:p-3 min-[420px]:grid-cols-3">
              {project.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">
                    {stat.label}
                  </span>
                  <span className="font-display font-medium text-foreground text-[18px] leading-none mt-1">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <Badge
                key={t}
                variant="secondary"
                className="bg-blue/10 text-blue border border-blue/20"
              >
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-3 border-t border-foreground/6 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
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
            {project.url !== "#" && (
              <a href={project.url} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-blue hover:opacity-80 focus-visible:outline-2 focus-visible:outline-blue">
                {project.url.startsWith("https://github.com/") ? "View source" : external ? "View project" : "Ask about this project"}
                <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
