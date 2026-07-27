import { Stars } from "./stars";
import type { Testimonial } from "@/types";

/** TestimonialCard — smaller card used in the grid. */
export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="group relative p-5 rounded-xl border border-white/[0.06] bg-[var(--color-card)] hover:border-white/15 transition-colors h-full flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Stars rating={t.rating} />
        <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.16em]">
          {t.platform}
        </span>
      </div>
      <p className="font-sans text-[12px] text-white/65 leading-[1.7] flex-1">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="pt-3 border-t border-white/[0.06] flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 grid place-items-center font-mono text-[9px] text-white/70">
          {t.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-sans font-medium text-white text-[11px] truncate">{t.name}</div>
          {t.role && (
            <div className="font-mono text-[9px] text-white/40 truncate">{t.role}</div>
          )}
        </div>
        {t.date && (
          <span className="font-mono text-[9px] text-white/25">{t.date}</span>
        )}
      </div>
    </div>
  );
}
