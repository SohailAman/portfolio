import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { PROJECTS } from "@/lib/data";
import type { ServiceKind } from "@/types";
import { ServiceIcon } from "./icons";

const offerings = [
  {
    kind: "ELECTRON",
    title: "Desktop apps",
    description: "Build desktop tools that save work locally, respond to keyboard shortcuts, and integrate with the OS.",
    projectId: "wallnote",
    example: "Wallnote · draggable notes, reminders, and a click-through desktop layer",
  },
  {
    kind: "DASH",
    title: "Dashboards and reporting",
    description: "Turn complex data into readable views with charts, tables, and filters that answer specific product questions.",
    projectId: "fulcrum-mvp",
    example: "Fulcrum MVP · blockchain ratings, market summaries, and reports",
  },
  {
    kind: "WEB",
    title: "Guided onboarding",
    description: "Break long questionnaires and setup flows into clear steps people can complete on their phones.",
    projectId: "madmuscles",
    example: "MadMuscles prototype · goal selection and workout preferences",
  },
  {
    kind: "LAND",
    title: "Responsive marketing sites",
    description: "Build landing pages with clear navigation and separate paths for different audiences.",
    projectId: "sponsorportalen",
    example: "SponsorPortalen · dedicated sections for sponsors, teams, and the humanitarian fund",
  },
] satisfies { kind: ServiceKind; title: string; description: string; projectId: string; example: string }[];

export function Services() {
  return (
    <SectionFrame id="services" label="Services" surface="default">
      <Container className="flex flex-col gap-5 sm:gap-6 lg:gap-8">
        <SectionHeader index="03" eyebrow="WHAT I BUILD" title="Services &" highlight="expertise" />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {offerings.map(({ kind, title, description, projectId, example }) => {
            const project = PROJECTS.find(({ id }) => id === projectId);
            const url = project?.url;

            return (
              <article key={kind} className="card-inset flex flex-col gap-3 rounded-xl border border-foreground/8 bg-card">
                <div className="flex items-center gap-3">
                  <ServiceIcon kind={kind} className="shrink-0 text-blue" aria-hidden />
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                <div className="mt-auto border-t border-foreground/8 pt-3 text-sm text-muted-foreground">
                  {url?.startsWith("https://") ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-2 text-blue hover:underline">
                      {example}<ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </a>
                  ) : example}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </SectionFrame>
  );
}
