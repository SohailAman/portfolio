import Image from "next/image";
import { Activity, ArrowUpRight, Briefcase, Layers3, LayoutDashboard, Monitor, Users } from "lucide-react";
import type { Project } from "@/types";

const ART = {
  "fulcrum-mvp": { icon: LayoutDashboard, tint: "from-[#202947] to-[#11172d]", accent: "text-indigo-300", labels: ["Workspace", "Overview", "Activity"] },
  cetena: { icon: Layers3, tint: "from-[#123f3b] to-[#101f29]", accent: "text-teal-200", labels: ["Interface", "Components", "Responsive UI"] },
  portfolio: { icon: Monitor, tint: "from-[#46233c] to-[#19142c]", accent: "text-pink-200", labels: ["Portfolio", "Selected work", "Installable PWA"] },
  sponsorportalen: { icon: Users, tint: "from-[#253b4e] to-[#131b31]", accent: "text-sky-200", labels: ["Sponsorship", "Partners", "Opportunities"] },
  "fire-n-hire": { icon: Briefcase, tint: "from-[#493022] to-[#232032]", accent: "text-orange-200", labels: ["Services", "About", "Get in touch"] },
} as const;

export function ProjectVisual({ project, featured = false }: { project: Project; featured?: boolean }) {
  const art = ART[project.id as keyof typeof ART];
  const Icon = art?.icon ?? Activity;

  return (
    <div className={`relative isolate grid overflow-hidden bg-[#111827] ${featured ? "min-h-40 sm:min-h-56" : "aspect-video"}`}>
      {project.cover ? (
        <Image
          src={project.cover}
          alt={`${project.title} project illustration`}
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-contain"
        />
      ) : (
        <div aria-hidden className={`grid place-items-center bg-linear-to-br p-3 sm:p-4 ${art?.tint ?? "from-[#25364b] to-[#161c2d]"}`}>
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/20 bg-[#101525]/80 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <span className="flex gap-1">{[0, 1, 2].map((dot) => <span key={dot} className="size-1 rounded-full bg-white/40" />)}</span>
              <span className="font-mono text-[10px] tracking-wider text-white/65">Illustration</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-semibold sm:text-lg">{project.title}</p>
                <p className={`mt-1 font-mono text-[10px] ${art?.accent ?? "text-sky-200"}`}>{art?.labels[0] ?? project.category}</p>
              </div>
              <Icon className={`size-8 ${art?.accent ?? "text-sky-200"}`} />
            </div>
            <div className="grid grid-cols-2 gap-1.5 px-3 pb-3">
              {(art?.labels.slice(1) ?? project.tags.slice(0, 2)).map((label) => (
                <div key={label} className="flex items-center justify-between gap-1 rounded-md bg-white/8 px-2 py-1.5 text-[10px] text-white/80">
                  {label}<ArrowUpRight className="size-3 shrink-0 opacity-55" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
