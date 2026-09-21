import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { TESTIMONIALS } from "@/lib/data";
import { TestimonialFeatured } from "./testimonial-featured";
import { TestimonialCard } from "./testimonial-card";

/**
 * Testimonials — shared section frame with a contained review surface.
 *
 *   1. section header (compact, single row on mobile)
 *   2. featured quote (full-bleed, the hero of this section)
 *   3. horizontal-snap card row below (full-width on mobile, 3-col grid on desktop)
 *
 * The decorative review-marquee that used to sit at the top of this section
 * was removed — it duplicated the same content shown in the cards below.
 *
 */
export function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const rest = TESTIMONIALS.filter((t) => t !== featured);

  return (
    <SectionFrame id="testimonials" label="Voices" surface="default">
      <div className="w-full">
        <Container className="pt-6 pb-3 lg:pt-8 lg:pb-4">
          <SectionHeader
            index="05"
            eyebrow="WHAT CLIENTS SAY"
            title="Real"
            highlight="reviews"
            description="Every quote here came from a paid engagement."
          />
        </Container>

        {featured && (
          <Container className="pb-1">
            <TestimonialFeatured t={featured} />
          </Container>
        )}

        <Container className="pt-4 pb-10 lg:pt-6 lg:pb-14">
          <div className="-mx-5 sm:-mx-6 lg:mx-0">
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar sm:px-6 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:snap-none">
              {rest.map((t) => (
                <div
                  key={t.id}
                  className="w-[78vw] shrink-0 snap-start sm:w-[360px] lg:w-auto lg:shrink"
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </SectionFrame>
  );
}
