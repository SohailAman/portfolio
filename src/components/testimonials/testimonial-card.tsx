import { Stars } from "./stars";
import type { Testimonial } from "@/types";

/** TestimonialCard — smaller card used in the grid. */
export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="group relative compact-card-inset rounded-xl border border-foreground/6 bg-card hover:border-foreground/15 transition-colors h-full flex flex-col gap-2 sm:gap-3">
      <div className="flex items-center justify-between">
        <Stars rating={t.rating} />
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
          {t.platform}
        </span>
      </div>
      <p className="font-sans text-sm text-muted-foreground leading-[1.7] flex-1">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="pt-3 border-t border-foreground/6 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-foreground/4 border border-foreground/10 grid place-items-center font-mono text-xs text-muted-foreground">
          {t.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-sans font-medium text-foreground text-xs truncate">{t.name}</div>
          {t.role && (
            <div className="font-mono text-xs text-muted-foreground truncate">{t.role}</div>
          )}
        </div>
        {t.date && (
          <span className="font-mono text-xs text-muted-foreground">{t.date}</span>
        )}
      </div>
    </div>
  );
}
