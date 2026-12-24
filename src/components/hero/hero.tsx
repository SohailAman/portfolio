import { Container } from "@/components/common/container";
import { FerroBackground } from "@/components/bg/ferro-background";
import { HeroCopy } from "./hero-copy";
import { HeroHelix } from "./hero-helix";
import { HeroStats } from "./hero-stats";
import { HeroMarquee } from "./hero-marquee";
import { HeroBackdrop } from "./hero-backdrop";

export function Hero() {
  return (
    <section
      id="hero"
      className="snap-s relative isolate flex min-h-svh flex-col overflow-hidden border-b border-foreground/6"
    >
      {/* Ferrofluid background, faded */}
      <HeroBackdrop>
        <FerroBackground scale={1.5} speed={0.085} turbulence={2} rimWidth={0.27} />
      </HeroBackdrop>

      <div className="relative grid grow items-center lg:grid-cols-2">
        <div className="pointer-events-none absolute inset-0 opacity-30 max-md:translate-x-8 max-md:translate-y-10 md:opacity-35 lg:opacity-85 lg:pointer-events-auto lg:relative lg:col-start-2 lg:row-start-1 lg:self-stretch md:max-lg:translate-x-12 md:max-lg:translate-y-14">
          <HeroHelix />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg/70 via-bg/30 via-42% to-transparent to-85% lg:hidden"
        />
        <div className="pointer-events-none relative flex w-full py-16 sm:py-20 lg:col-span-2 lg:col-start-1 lg:row-start-1">
          <Container>
            <div className="lg:w-1/2"><HeroCopy /></div>
          </Container>
        </div>
      </div>

      <HeroStats />
      <HeroMarquee />
    </section>
  );
}
