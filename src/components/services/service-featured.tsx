import { ServiceIcon } from "./icons";
import type { Service } from "@/types";

/** ServiceFeatured — large interactive card for the highlighted offering. */
export function ServiceFeatured({ service }: { service: Service }) {
  return (
    <div className="group relative p-7 lg:p-8 rounded-2xl border border-[var(--color-blue)]/25 bg-gradient-to-br from-[var(--color-blue)]/[0.08] via-[var(--color-card)] to-[var(--color-violet)]/[0.04] overflow-hidden flex flex-col gap-5 h-full min-h-[400px]">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--color-blue)]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[var(--color-violet)]/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="text-[var(--color-blue)]">
          <ServiceIcon kind={service.kind} size={36} />
        </div>
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-blue)] border border-[var(--color-blue)]/30 bg-[var(--color-blue)]/10 rounded-full px-2.5 py-1">
          ⌑ Featured
        </span>
      </div>

      <div className="relative">
        <h3 className="font-display font-medium text-white leading-[1.1] text-[clamp(22px,2.2vw,30px)]">
          {service.title}
        </h3>
        <p className="font-sans text-[13px] text-white/65 leading-[1.7] mt-3 max-w-[420px]">
          {service.description}
        </p>
      </div>

      {service.points && service.points.length > 0 && (
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-2 mt-1">
          {service.points.map((p) => (
            <div key={p} className="flex items-center gap-2 font-mono text-[10px] text-white/55">
              <span className="w-1 h-1 rounded-full bg-[var(--color-blue)]" />
              {p}
            </div>
          ))}
        </div>
      )}

      <div className="relative mt-auto pt-4 border-t border-white/[0.06] grid grid-cols-3 gap-3">
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">Delivery</div>
          <div className="font-sans text-[11px] text-white/70 mt-1">{service.delivery ?? "Flexible"}</div>
        </div>
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">Duration</div>
          <div className="font-sans text-[11px] text-white/70 mt-1">{service.duration ?? "—"}</div>
        </div>
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">Starts</div>
          <div className="font-sans text-[11px] text-[var(--color-blue)] mt-1">{service.priceHint ?? "By quote"}</div>
        </div>
      </div>

      <a
        href="#contact"
        className="relative inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-[11px] font-semibold bg-[var(--color-blue)] text-white hover:opacity-90 transition-opacity self-start"
      >
        Discuss a brief <span aria-hidden>→</span>
      </a>
    </div>
  );
}
