import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Code2, Monitor } from "lucide-react";
import type { Project } from "@/types";

/** ProjectCardLarge — featured case-study card with rich detail. */
export function ProjectCardLarge({ project }: { project: Project }) {
  const external = project.url.startsWith("https://");
  const Icon = project.category === "Electron" ? Monitor : Code2;
  return (
    <article className="group relative rounded-2xl border border-foreground/8 bg-card overflow-hidden hover:border-blue/40 transition-colors">
      <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
        {/* visual */}
        <div className="relative h-44 sm:h-60 lg:h-auto bg-linear-to-br from-blue/15 to-bg2 overflow-hidden">
          {project.cover ? (
            <Image src={project.cover} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          ) : (
            <>
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(color-mix(in srgb, var(--color-blue) calc(0.18 * 100%), transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--color-blue) calc(0.18 * 100%), transparent) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                  transform: "perspective(700px) rotateX(40deg) translateY(20%) scale(1.4)",
                  transformOrigin: "50% 100%",
                }}
              />
              <div className="absolute inset-0 grid place-items-center">
                <Icon aria-hidden className="absolute z-10 size-10 text-blue" />
                <div className="relative">
                  <div className="w-36 h-36 rounded-2xl border border-foreground/10 bg-foreground/4 backdrop-blur-md shadow-2xl -rotate-6 group-hover:rotate-0 transition-transform" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-7 rounded-full border border-foreground/10 bg-foreground/4 backdrop-blur-md -translate-y-14 -rotate-3 group-hover:-rotate-1 transition-transform" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-7 rounded-full border border-foreground/10 bg-foreground/4 backdrop-blur-md translate-y-12 rotate-3 group-hover:rotate-1 transition-transform" />
                </div>
              </div>
            </>
          )}

          <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
            <span className="font-mono text-xs text-foreground tracking-[0.18em] uppercase rounded bg-card/90 px-2 py-1">
              {project.subtitle}
            </span>
            {project.featured && (
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-blue border border-blue/30 bg-blue/10 rounded-full px-2.5 py-1">
                ⌑ Featured
              </span>
            )}
          </div>
        </div>

        {/* body */}
        <div className="p-6 lg:p-7 flex flex-col gap-3">
          <div className="flex flex-col items-start gap-2 min-[420px]:flex-row min-[420px]:items-baseline min-[420px]:justify-between">
            <h3 className="font-display font-medium text-foreground text-[22px] leading-tight tracking-tight">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
              {project.category}
            </span>
          </div>

          {project.blurb && (
            <p className="font-sans text-sm text-muted-foreground leading-[1.7]">
              {project.blurb}
            </p>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <ul className="flex flex-col gap-1.5 mt-1">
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
            <div className="grid grid-cols-1 gap-3 rounded-lg border border-foreground/6 bg-bg2/40 p-3 min-[420px]:grid-cols-3">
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

          <div className="flex flex-wrap gap-1.5 mt-1">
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
