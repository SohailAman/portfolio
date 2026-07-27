import { Stars } from "./stars";
import { TESTIMONIALS } from "@/lib/data";

/** TestimonialsStats — aggregate rating card shown next to the featured quote. */
export function TestimonialsStats() {
  return (
    <div className="h-full p-6 rounded-xl border border-white/[0.06] bg-[var(--color-card)] flex flex-col gap-4">
      <span className="font-mono text-[10px] text-white/40 tracking-[0.18em] uppercase">
        Aggregate
      </span>
      <div className="flex items-end gap-2">
        <span className="font-display font-medium text-white text-[56px] leading-none tracking-[-0.05em]">
          5.0
        </span>
        <span className="font-mono text-[10px] text-white/40 mb-2">/ 5.0</span>
      </div>
      <Stars rating={5} />
      <p className="font-sans text-[11px] text-white/50 leading-[1.6]">
        Average across {TESTIMONIALS.length} verified reviews on Upwork, Fiverr and
        direct engagements.
      </p>
      <div className="mt-auto grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.06]">
        <div>
          <div className="font-display text-white text-[18px] leading-none">
            100<span className="text-[var(--color-blue)]">%</span>
          </div>
          <div className="font-mono text-[8px] text-white/40 mt-1 uppercase tracking-[0.14em]">
            Job success
          </div>
        </div>
        <div>
          <div className="font-display text-white text-[18px] leading-none">
            500<span className="text-[var(--color-blue)]">+</span>
          </div>
          <div className="font-mono text-[8px] text-white/40 mt-1 uppercase tracking-[0.14em]">
            Shipped
          </div>
        </div>
        <div>
          <div className="font-display text-white text-[18px] leading-none">
            4<span className="text-[var(--color-blue)]">+</span>
          </div>
          <div className="font-mono text-[8px] text-white/40 mt-1 uppercase tracking-[0.14em]">
            Years
          </div>
        </div>
      </div>
    </div>
  );
}
