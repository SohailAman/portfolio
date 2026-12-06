import { Quote } from "lucide-react";
import { Stars } from "./stars";
import type { Testimonial } from "@/types";

/** TestimonialFeatured — compact quote card. Sized to fit alongside the card row. */
export function TestimonialFeatured({ t }: { t: Testimonial }) {
  return (
    <div className="relative p-5 sm:p-6 lg:p-7 rounded-2xl border border-blue/25 bg-linear-to-br from-blue/8 via-card to-violet/5 overflow-hidden flex flex-col gap-3 sm:gap-4">
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-violet/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-start justify-between gap-3">
        <Quote
          size={40}
          strokeWidth={1.4}
          className="relative text-blue opacity-40 shrink-0"
          fill="currentColor"
        />
        <div className="flex items-center gap-2">
          <Stars rating={t.rating} size={12} />
          {t.date && (
            <span className="font-mono text-xs text-muted-foreground">{t.date}</span>
          )}
        </div>
      </div>

      <blockquote className="relative font-display font-normal text-foreground leading-[1.3] tracking-[-0.015em] text-[15px] sm:text-[17px] lg:text-[19px]">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <div className="relative pt-3 border-t border-foreground/6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-blue/15 border border-blue/30 grid place-items-center font-display font-bold text-xs text-blue shrink-0">
          {t.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-sans font-semibold text-foreground text-sm truncate">{t.name}</div>
          <div className="font-mono text-xs text-muted-foreground truncate">
            {t.role ? `${t.role} · ` : ""}
            {t.platform}
          </div>
        </div>
      </div>
    </div>
  );
}
