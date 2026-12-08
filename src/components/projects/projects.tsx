"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { PROJECTS } from "@/lib/data";
import type { ProjectCategory } from "@/types";
import { ProjectsFilters } from "./projects-filters";
import { ProjectCardLarge } from "./project-card-large";
import { ProjectCardSmall } from "./project-card-small";

export function Projects() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  // featured first
  const ordered = useMemo(
    () => [...visible].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    [visible],
  );

  const lead = ordered[0];
  const rest = ordered.slice(1);

  return (
    <SectionFrame id="projects" label="Work" surface="raised">
      <Container className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
        <div className="flex flex-col gap-3 max-w-[640px]">
          <SectionHeader
            index="04"
            eyebrow="SELECTED PROJECTS"
            title="Real"
            highlight="work"
          />
        </div>

        <ProjectsFilters value={filter} onChange={setFilter} />

        {lead && <ProjectCardLarge project={lead} />}

        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {rest.map((p, i) => (
              <ProjectCardSmall key={p.id} project={p} index={i} />
            ))}
          </div>
        )}

        {visible.length === 0 && (
          <div className="text-center py-10 font-mono text-xs text-muted-foreground">
            No projects in this category yet.
          </div>
        )}
      </Container>
    </SectionFrame>
  );
}
