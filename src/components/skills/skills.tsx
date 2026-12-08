import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { SKILLS } from "@/lib/data";
import { PrimaryStack } from "./primary-stack";
import { SkillsTabs } from "./skills-tabs";

export function Skills() {
  const primary = SKILLS.filter((s) => s.group === "primary").sort(
    (a, b) => b.level - a.level,
  );
  const rest = SKILLS.filter((s) => s.group !== "primary").length;

  return (
    <SectionFrame id="skills" label="Skills" surface="raised">
      <Container className="flex flex-col gap-5 sm:gap-6 lg:gap-8">
        <SectionHeader
          index="02"
          eyebrow="CODING EXPERTISE"
          title="Skills &"
          highlight="tech stack"
          description={`Live snapshot of the production stack — primary tools at the top, supporting libraries below. ${rest}+ more in the tabs.`}
        />

        {/* Featured: live primary stack */}
        <PrimaryStack items={primary} />

        {/* Tabs: every other group, ordered with primary/markup intentionally at the
            extremes so HTML/CSS stays at the bottom. */}
        <SkillsTabs />
      </Container>
    </SectionFrame>
  );
}
