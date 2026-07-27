import { Stars } from "./stars";
import type { Testimonial } from "@/types";

/** TestimonialFeatured — big quote card with a giant 56px quote mark. */
export function TestimonialFeatured({ t }: { t: Testimonial }) {
  return (
    <div className="relative h-full p-7 lg:p-9 rounded-2xl border border-[var(--color-blue)]/25 bg-gradient-to-br from-[var(--color-blue)]/[0.08] via-[var(--color-card)] to-[var(--color-violet)]/[0.05] overflow-hidden flex flex-col gap-5">
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[var(--color-blue)]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-[var(--color-violet)]/10 blur-3xl pointer-events-none" />

      <svg
        width="56"
        height="42"
        viewBox="0 0 56 42"
        fill="none"
        className="relative text-[var(--color-blue)] opacity-40"
      >
        <path
          d="M0 42V28C0 18 4 10 14 4l4 6c-5 3-8 7-8 12h8v20H0zm32 0V28c0-10 4-18 14-24l4 6c-5 3-8 7-8 12h8v20H32z"
          fill="currentColor"
        />
      </svg>

      <blockquote className="relative font-display font-normal text-white leading-[1.25] tracking-[-0.015em] text-[clamp(18px,2vw,24px)]">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <div className="relative mt-auto pt-5 border-t border-white/[0.06] flex items-end justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--color-blue)]/15 border border-[var(--color-blue)]/30 grid place-items-center font-display font-bold text-[12px] text-[var(--color-blue)]">
            {t.initials}
          </div>
          <div>
            <div className="font-sans font-semibold text-white text-[13px]">{t.name}</div>
            <div className="font-mono text-[10px] text-white/45">
              {t.role ? `${t.role} · ` : ""}
              {t.platform}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Stars rating={t.rating} />
          {t.date && (
            <span className="font-mono text-[9px] text-white/30">{t.date}</span>
          )}
        </div>
      </div>
    </div>
  );
}
