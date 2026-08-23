"use client";

/**
 * SkillsTabs — shadcn Tabs driven by the SKILLS data.
 *   • Mobile: tab bar is a horizontal scroll-snap row, content is a
 *     tight 1-col compact list (native-app feel).
 *   • Desktop: full tab bar + 3-col card grid.
 */

import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SKILLS } from "@/lib/data";
import type { Skill, SkillGroup } from "@/types";
import { SkillCard, groupStyle } from "./skill-card";

const GROUP_ORDER: SkillGroup[] = [
  "primary",
  "frameworks",
  "styling",
  "backend",
  "tooling",
  "design",
  "motion",
  "markup",
];

const DEFAULT_GROUP: SkillGroup = "frameworks";

export function SkillsTabs() {
  const [active, setActive] = useState<SkillGroup>(DEFAULT_GROUP);

  // Listen for the constellation panel's "View in Skills" action: pre-select
  // the matching group tab. The constellation also smooth-scrolls to #skills,
  // so by the time the user arrives here, the right tab is already active.
  useEffect(() => {
    const onJump = (e: Event) => {
      const group = (e as CustomEvent<{ group: SkillGroup }>).detail?.group;
      if (group) setActive(group);
    };
    window.addEventListener("constellation:jump", onJump);
    return () => window.removeEventListener("constellation:jump", onJump);
  }, []);

  return (
    <Tabs value={active} onValueChange={(v) => setActive(v as SkillGroup)}>
      {/* Tab bar — scrollable on mobile, full on desktop */}
      <div className="-mx-5 sm:-mx-6 lg:mx-0 overflow-x-auto no-scrollbar">
        <TabsList className="inline-flex w-max gap-1 px-5 sm:px-6 lg:px-1 lg:w-auto">
          {GROUP_ORDER.map((g) => {
            const c = groupStyle(g);
            const count = SKILLS.filter((s) => s.group === g).length;
            if (count === 0) return null;
            return (
              <TabsTrigger key={g} value={g} className="text-[11px] lg:text-sm">
                <span
                  aria-hidden
                  className="inline-block w-1 h-1 rounded-full mr-1.5"
                  style={{ background: c.color, boxShadow: `0 0 4px ${c.color}` }}
                />
                {c.label}
                <span className="ml-1.5 text-white/30">{count}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>

      {GROUP_ORDER.map((g) => (
        <TabsContent key={g} value={g} className="mt-5 lg:mt-6">
          {/* Mobile: tight 1-col list. Desktop: 2-3 col card grid. */}
          <div className="flex flex-col gap-2 lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:gap-2.5">
            {SKILLS.filter((s) => s.group === g)
              .sort((a, b) => b.level - a.level)
              .map((s) => (
                <div key={s.name} className="animate-fade-up">
                  <SkillCard skill={s} />
                </div>
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
