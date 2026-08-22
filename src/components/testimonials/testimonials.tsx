import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import { TESTIMONIALS } from "@/lib/data";
import { TestimonialFeatured } from "./testimonial-featured";
import { TestimonialCard } from "./testimonial-card";
import { TestimonialsMarquee } from "./testimonials-marquee";

/**
 * Testimonials — full-bleed, non-snap-pinned.
 *
 *   1. thin full-width marquee at the very top (decorative strip, ~40px)
 *   2. section header (compact, single row on mobile)
 *   3. featured quote (full-bleed, the hero of this section)
 *   4. horizontal-snap card row below (full-width on mobile, 3-col grid on desktop)
 *
 * Deliberately not using SectionFrame so the section sizes to its content
 * instead of being clipped by a 100svh snap-stop.
 */
export function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const rest = TESTIMONIALS.filter((t) => t !== featured);

  return (
    <section
      id="testimonials"
      className="relative border-t border-white/[0.06] bg-[var(--color-bg)]"
    >
      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-5 py-2 border-b border-white/[0.06] bg-[var(--color-bg2)]/60">
        <span className="font-mono uppercase tracking-[0.2em] text-[9px] text-white/35">
          Voices
        </span>
        <span className="font-mono text-[9px] text-white/25 tracking-[0.18em]">
          /scroll
        </span>
      </div>

      {/* Full-width marquee — thin strip at the top */}
      <div className="w-full">
        <TestimonialsMarquee />
      </div>

      {/* Section header */}
      <Container className="pt-6 lg:pt-8 pb-3 lg:pb-4">
        <SectionHeader
          index="05"
          eyebrow="WHAT CLIENTS SAY"
          title="Real"
          highlight="reviews"
          description="Every quote here came from a paid engagement."
        />
      </Container>

      {/* Featured — full bleed, compact */}
      {featured && (
        <div className="px-5 sm:px-6 lg:px-10">
          <TestimonialFeatured t={featured} />
        </div>
      )}

      {/* Card row — horizontal scroll on mobile, 3-col grid on desktop */}
      <Container className="pt-4 lg:pt-6 pb-10 lg:pb-14">
        <div className="-mx-5 sm:-mx-6 lg:mx-0">
          <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-6 lg:px-0 pb-2 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:snap-none">
            {rest.map((t) => (
              <div
                key={t.id}
                className="snap-start shrink-0 w-[78vw] sm:w-[360px] lg:w-auto lg:shrink"
              >
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
