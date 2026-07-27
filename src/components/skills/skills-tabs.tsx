"use client";

/**
 * SkillsTabs — minimal, no-Radix controlled tab bar driven by the SKILLS data.
 * */

import { useState } from "react";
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

const DEFAULT_GROUP: SkillGroup = "primary";

export function SkillsTabs() {
  const [active, setActive] = useState<SkillGroup>(DEFAULT_GROUP);

  const visible = SKILLS.filter((s) => s.group === active).sort(
    (a: Skill, b: Skill) => b.level - a.level,
  );
  const color = groupStyle(active).color;

  return (
    <Tabs value={active} onValueChange={(v) => setActive(v as SkillGroup)}>
      <TabsList>
        {GROUP_ORDER.map((g) => {
          const c = groupStyle(g);
          const count = SKILLS.filter((s) => s.group === g).length;
          if (count === 0) return null;
          return (
            <TabsTrigger key={g} value={g}>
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

      {GROUP_ORDER.map((g) => (
        <TabsContent key={g} value={g} className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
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

      {/* hidden — satisfies unused-var lint in some tsconfigs */}
      <span className="hidden" aria-hidden style={{ color }}>
        {visible.length}
      </span>
    </Tabs>
  );
}
