import { ProjectVisual } from "./project-visual";
import { ArrowUpRight } from "lucide-react";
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
  const live = project.url.startsWith("https://");
  return (
    <a
      id={`work-${project.id}`}
      href={project.url}
      target={live ? "_blank" : undefined}
      rel={live ? "noopener noreferrer" : undefined}
      style={{ animationDelay: `${index * 60}ms` }}
      className={cn(
        "group relative block scroll-mt-6 rounded-xl border border-foreground/6 bg-card",
        "overflow-hidden hover:border-blue/30 transition-colors h-full",
        "motion-safe:animate-fade-up focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
      )}
    >
      {project.cover && <ProjectVisual cover={project.cover} title={project.title} />}

      <div className="compact-card-inset">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display font-medium text-foreground text-sm leading-tight group-hover:text-blue transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.14em]">
            {project.category}
          </span>
        </div>
        <p className="font-mono text-xs text-muted-foreground mt-1 truncate">
          {project.subtitle}
        </p>
        {project.blurb && (
          <p className="font-sans text-xs text-muted-foreground mt-2 line-clamp-2">
            {project.blurb}
          </p>
        )}

        <div className="flex flex-wrap gap-1 mt-2 sm:mt-3">
          {project.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-1.5 py-[1px] rounded border border-foreground/10 text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="mt-2 inline-flex items-center gap-1 text-xs text-blue">
          {project.url.startsWith("https://github.com/") ? "View source" : live ? "View project" : "Ask about this project"}
          <ArrowUpRight size={12} aria-hidden />
        </span>
      </div>
    </a>
  );
}
