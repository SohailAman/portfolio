import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { ProfileCard } from "./profile-card";
import { Avatar } from "./avatar";
import { ABOUT } from "@/lib/data";

export function About() {
  return (
    <SectionFrame id="about" label="About" surface="default">
      <Container className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Left column — narrative + BIG photo */}
        <div className="flex flex-col gap-8">
          <SectionHeader
            index="01"
            eyebrow="WHO I AM"
            title="I build"
            highlight="frontend systems"
            description="I'm Sohail Aman, a senior frontend developer based in Gilgit Baltistan, Pakistan. I partner with startups and product teams to design, build and ship React, Next.js and Electron products — from AI chat surfaces to installable PWAs to multi-tenant SaaS dashboards."
          />

          {/* BIG photo + quote side-by-side */}
          <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 items-center pt-2">
            <Avatar photo={ABOUT.photo} initials="SA" size={200} />
            <div className="font-sans text-[13px] text-muted-foreground leading-[1.75] italic border-l border-blue/30 pl-4">
              &ldquo;I work remote-first with a tight 5-7 day increment loop. My stack
              is opinionated where it matters (TypeScript, Next, Tailwind, shadcn)
              and flexible where it doesn&apos;t. I treat your codebase like my own.&rdquo;
            </div>
          </div>

          {/* socials */}
          <div className="flex flex-wrap gap-2 mt-1">
            <a
              href={ABOUT.socials.find(({ label }) => label === "View Resume")?.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-target="action"
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-sm font-semibold bg-primary brand-fill text-primary-foreground hover:opacity-90 transition-opacity"
            >
              View Resume
            </a>
            {ABOUT.socials
              .filter((s) => s.label !== "View Resume")
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-target="action"
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-sm font-medium border border-foreground/10 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  {s.label}
                </a>
              ))}
          </div>
        </div>

        {/* Right column — profile card */}
        <ProfileCard />
      </Container>
    </SectionFrame>
  );
}
