import { FileText } from "lucide-react";
import { siGithub, siInstagram } from "simple-icons";
import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { ProfileCard } from "./profile-card";
import { Avatar } from "./avatar";
import { ABOUT } from "@/lib/data";

const SOCIAL_ICONS: Record<string, string> = {
  GitHub: siGithub.path,
  LinkedIn: "M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4Zm2.5 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM5 10h3v9H5v-9Zm5 0h3v1.2c.6-.9 1.5-1.4 2.8-1.4 2.4 0 3.2 1.5 3.2 4V19h-3v-4.6c0-1.2-.3-2-1.4-2-1.1 0-1.6.8-1.6 2V19h-3v-9Z",
  Instagram: siInstagram.path,
};

export function About() {
  return (
    <SectionFrame id="about" label="About" surface="default">
      <Container className="grid items-start gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <Avatar photo={ABOUT.photo} className="mx-auto max-w-md" />
        <div className="flex min-w-0 flex-col gap-6 md:pt-4">
          <SectionHeader
            index="01"
            eyebrow="WHO I AM"
            title="I build"
            highlight="frontend systems"
            description="I'm Sohail Aman, a senior frontend developer based in Gilgit Baltistan, Pakistan. I partner with startups and product teams to design, build and ship React, Next.js and Electron products — from AI chat surfaces to installable PWAs to multi-tenant SaaS dashboards."
          />
          <p className="border-l border-primary/30 pl-4 text-sm leading-relaxed text-muted-foreground">
            I work remote-first in 5–7 day increments. I reach for TypeScript, Next.js,
            Tailwind and shadcn, and adapt to the codebase I’m working in.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {ABOUT.socials.map(({ label, href }) => {
              const resume = label === "View Resume";

              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  data-cursor-target="action"
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${resume
                    ? "brand-fill bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                    : "w-11 border border-foreground/15 text-muted-foreground hover:border-primary hover:text-foreground"}`}
                >
                  {resume ? (
                    <><FileText aria-hidden className="size-4" /> View Resume</>
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d={SOCIAL_ICONS[label]} />
                    </svg>
                  )}
                </a>
              );
            })}
          </div>
          <ProfileCard />
        </div>
      </Container>
    </SectionFrame>
  );
}
