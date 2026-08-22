import { TESTIMONIALS } from "@/lib/data";
import { Stars } from "./stars";

/**
 * TestimonialsMarquee — full-viewport-width scrolling review pills.
 * A thin decorative strip with a single row of review pills scrolling right-to-left.
 */
export function TestimonialsMarquee() {
  // duplicate the items so the loop is seamless
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div
      className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[var(--color-bg2)]/50 py-2"
      aria-label="Scrolling client reviews"
    >
      <div
        className="flex w-max animate-marquee items-center gap-3"
        style={{ animationDuration: "45s" }}
      >
        {items.map((t, i) => (
          <div
            key={`${t.id}-${i}`}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.06] bg-[var(--color-card)]/80 flex-shrink-0"
          >
            <span className="w-6 h-6 rounded-full bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/30 grid place-items-center font-display font-bold text-[9px] text-[var(--color-blue)] flex-shrink-0">
              {t.initials}
            </span>
            <span className="font-sans text-[11px] text-white/65 italic max-w-[200px] sm:max-w-[280px] truncate">
              &ldquo;{t.quote}&rdquo;
            </span>
            <span className="font-mono text-[8px] text-white/30 uppercase tracking-[0.14em] flex-shrink-0 hidden sm:inline">
              {t.name}
            </span>
            <Stars rating={t.rating} size={9} />
          </div>
        ))}
      </div>
    </div>
  );
}
