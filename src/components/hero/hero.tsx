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
      // NO overflow-hidden — the globe, glows and skill pins should be allowed
      // to extend past the section bounds. min-h-svh keeps the snap-stop height
      // intact on mobile.
      className="snap-s relative flex flex-col border-b border-white/6 min-h-svh"
    >
      {/* Ferrofluid background, faded so text stays legible */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 fade-bottom">
        <FerroBackground scale={1.5} speed={0.05} turbulence={2} rimWidth={0.27} />
      </div>

      {/*
        Inverted mesh tint.
        Previously: `ellipse_at_center` — transparent at the middle of
        the viewport, dark at the edges, so the right half (where the
        constellation lives) was the lighter half because the Ferro
        background was bleeding through.
        Now: a left-to-right linear gradient — fully transparent on the
        left where the hero copy sits (the Ferro background provides
        enough darkness on its own for the white text), and a heavy
        dark tint on the right where the constellation needs the most
        contrast to read.
      */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-[linear-gradient(to_right,rgba(6,8,15,0)_0%,rgba(6,8,15,0)_38%,rgba(6,8,15,0.55)_72%,rgba(6,8,15,0.95)_100%)]" />

      {/* Hero body — full-height 2-col on desktop, stacked on mobile.
          Grid uses `items-stretch` so the constellation column matches
          the text column's height. `overflow-visible` is on the body
          AND the grid: the constellation is allowed to spill behind the
          text and beyond the section, nothing clips mid-page. */}
      <div className="relative z-2 flex-1 flex items-stretch pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-visible">
        <Container className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-6 lg:gap-10 items-stretch overflow-visible">
          {/* Original positions: text LEFT, constellation RIGHT. The
              constellation column has the inverted (darker) mesh
              behind it now, so the user gets the dark backdrop they
              asked for without moving the content. */}
          <div className="order-1 lg:order-1 overflow-visible relative z-3">
            <HeroCopy />
          </div>
          <div
            className="order-2 lg:order-2 -mx-2 sm:mx-0 overflow-visible relative z-2"
            style={{ contentVisibility: "auto", containIntrinsicSize: "100vh" }}
          >
            <HeroGlobe />
          </div>
        </Container>
      </div>

      <HeroStats />
      <HeroMarquee />
    </section>
  );
}
