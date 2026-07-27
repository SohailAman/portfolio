import { Container } from "@/components/common/container";
import { FerroBackground } from "@/components/bg/ferro-background";
import { HeroCopy } from "./hero-copy";
import { HeroGlobe } from "./hero-globe";
import { HeroStats } from "./hero-stats";
import { HeroMarquee } from "./hero-marquee";

export function Hero() {
  return (
    <section
      id="hero"
      className="snap-s relative flex flex-col overflow-hidden border-b border-white/6"
    >
      {/* Ferrofluid background, faded so text stays legible */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-0 fade-bottom">
        <FerroBackground scale={1.5} speed={0.05} turbulence={2} rimWidth={0.27} />

      </div>

      {/* Soft tint to keep text legible over the gradient */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,8,15,0.45)_55%,rgba(6,8,15,0.95)_100%)]" />

      {/* Hero body — centered 2-col grid */}
      <div className="relative z-2 flex-1 flex items-center pt-28 pb-12">
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <HeroCopy />
          <HeroGlobe />
        </Container>
      </div>

      <HeroStats />
      <HeroMarquee />
    </section>
  );
}
