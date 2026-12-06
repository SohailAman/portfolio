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
      className="snap-s relative flex min-h-[100svh] flex-col overflow-hidden border-b border-foreground/6 lg:h-svh lg:min-h-svh"
    >
      {/* Ferrofluid background, faded */}
      <HeroBackdrop>
        <FerroBackground scale={1.5} speed={0.085} turbulence={2} rimWidth={0.27} />
      </HeroBackdrop>

      <div aria-hidden="true" className="absolute inset-0 z-1 pointer-events-none bg-linear-to-r from-transparent from-70% to-bg/45" />

      <div className="relative z-2 min-h-0 flex-1 overflow-visible max-sm:pt-20 max-lg:pt-24 max-sm:pb-6 lg:overflow-hidden">
        <Container className="grid h-full min-h-0 grid-cols-1 items-stretch gap-6 overflow-visible lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
          <div className="relative z-3 order-1 self-center overflow-visible lg:order-1">
            <HeroCopy />
          </div>
          <div
            className="relative z-2 order-2 min-h-0 overflow-visible lg:order-2 -mx-2 sm:mx-0"
            style={{ contentVisibility: "auto", containIntrinsicSize: "100vh" }}
          >
            <HeroHelix />
          </div>
        </Container>
      </div>

      <HeroStats />
      <HeroMarquee />
    </section>
  );
}
