import { TESTIMONIALS } from "@/lib/data";
import { Stars } from "./stars";

/** TestimonialsMarquee — a horizontally-scrolling row of mini quote cards. */
export function TestimonialsMarquee() {
  // duplicate for seamless loop
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="relative overflow-hidden mask-fade">
      <div className="flex gap-4 whitespace-nowrap animate-marquee" style={{ width: "max-content" }}>
        {items.map((t, i) => (
          <div
            key={`${t.id}-${i}`}
            className="inline-flex items-center gap-3 px-4 py-3 rounded-full border border-white/[0.06] bg-[var(--color-card)]/80 hover:border-white/15 transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/30 grid place-items-center font-display font-bold text-[10px] text-[var(--color-blue)] flex-shrink-0">
              {t.initials}
            </span>
            <span className="font-sans text-[12px] text-white/70 italic whitespace-normal max-w-[320px] line-clamp-1">
              &ldquo;{t.quote}&rdquo;
            </span>
            <span className="font-mono text-[9px] text-white/35 uppercase tracking-[0.14em] flex-shrink-0">
              {t.name} · {t.platform}
            </span>
            <Stars rating={t.rating} size={10} />
          </div>
        ))}
      </div>
    </div>
  );
}
