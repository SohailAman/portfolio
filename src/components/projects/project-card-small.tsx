import Image from "next/image";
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
      href={project.url}
      target={live ? "_blank" : undefined}
      rel={live ? "noopener noreferrer" : undefined}
      style={{ animationDelay: `${index * 60}ms` }}
      className={cn(
        "group relative block rounded-xl border border-foreground/6 bg-card",
        "overflow-hidden hover:border-blue/30 transition-colors h-full",
        "motion-safe:animate-fade-up focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
      )}
    >
      <div className="relative h-[140px] bg-linear-to-br from-blue/15 to-bg2 overflow-hidden">
        {project.cover ? (
          <Image src={project.cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity"
              style={{
                backgroundImage:
                  "linear-gradient(color-mix(in srgb, var(--color-blue) calc(0.18 * 100%), transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--color-blue) calc(0.18 * 100%), transparent) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                transform: "perspective(500px) rotateX(45deg) translateY(20%) scale(1.6)",
                transformOrigin: "50% 100%",
              }}
            />
            {/* hover scan line */}
            <div
              aria-hidden
              className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-blue/70 to-transparent -translate-y-2 motion-safe:group-hover:translate-y-[160px] motion-safe:transition-transform duration-700"
            />
          </>
        )}

        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <span className="font-mono text-xs text-muted-foreground tracking-[0.16em] uppercase">
            {project.year ?? ""}
          </span>
          {project.featured && (
            <span className="w-1.5 h-1.5 rounded-full bg-blue shadow-[0_0_8px_var(--color-blue)]" />
          )}
        </div>

        {/* hovering project name overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <span className="font-mono text-xs text-foreground tracking-[0.16em] uppercase rounded bg-card/90 px-2 py-1">
            <ArrowUpRight size={12} className="mr-1 inline" aria-hidden />{project.url.startsWith("https://github.com/") ? "View source" : live ? "View project" : "Ask about this project"}
          </span>
        </div>
      </div>

      <div className="p-4">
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

        <div className="flex flex-wrap gap-1 mt-3">
          {project.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-1.5 py-[1px] rounded border border-foreground/10 text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
