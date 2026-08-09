import { TESTIMONIALS } from "@/lib/data";
import { FullWidthMarquee } from "@/components/common/full-width-marquee";
import { Stars } from "./stars";

/** TestimonialsMarquee — full-viewport-width scrolling review pills. */
export function TestimonialsMarquee() {
  const items = TESTIMONIALS.map((t) => ({
    key: t.id,
    content: (
      <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/[0.08] bg-[var(--color-card)]/90 hover:border-[var(--color-blue)]/25 transition-colors">
        <span className="w-8 h-8 rounded-full bg-[var(--color-blue)]/10 border border-[var(--color-blue)]/30 grid place-items-center font-display font-bold text-[11px] text-[var(--color-blue)] flex-shrink-0">
          {t.initials}
        </span>
        <span className="font-sans text-[13px] text-white/75 italic max-w-[280px] sm:max-w-[360px] truncate">
          &ldquo;{t.quote}&rdquo;
        </span>
        <span className="font-mono text-[9px] text-white/35 uppercase tracking-[0.14em] flex-shrink-0 hidden sm:inline">
          {t.name} · {t.platform}
        </span>
        <Stars rating={t.rating} size={11} />
      </div>
    ),
  }));

  return <FullWidthMarquee items={items} duration={40} />;
}
