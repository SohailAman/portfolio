import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { TESTIMONIALS } from "@/lib/data";
import { TestimonialFeatured } from "./testimonial-featured";
import { TestimonialCard } from "./testimonial-card";
import { TestimonialsStats } from "./testimonials-stats";
import { TestimonialsMarquee } from "./testimonials-marquee";

export function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const rest = TESTIMONIALS.filter((t) => t !== featured);

  return (
    <SectionFrame id="testimonials" label="Voices" surface="default">
      {/* Full-width marquee — outside the Container so it bleeds edge-to-edge */}
      <div className="w-full mb-8 lg:mb-10">
        <TestimonialsMarquee />
      </div>

      <Container className="flex flex-col gap-8">
        <SectionHeader
          index="05"
          eyebrow="WHAT CLIENTS SAY"
          title="Real"
          highlight="reviews"
          description="Every quote here came from a paid engagement. The marquee above shows the full list — add or update entries in `src/lib/data.ts` and the grid re-renders."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 lg:row-span-2 min-h-[320px] lg:min-h-[360px]">
            {featured && <TestimonialFeatured t={featured} />}
          </div>

          <TestimonialsStats />

          {rest.slice(0, 2).map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>

        {rest.length > 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.slice(2).map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        )}
      </Container>
    </SectionFrame>
  );
}
