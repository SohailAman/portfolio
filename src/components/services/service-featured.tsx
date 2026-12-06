import { ServiceIcon } from "./icons";
import type { Service } from "@/types";

/** ServiceFeatured — large interactive card for the highlighted offering. */
export function ServiceFeatured({ service }: { service: Service }) {
  return (
    <div className="group relative p-7 lg:p-8 rounded-2xl border border-blue/25 bg-linear-to-br from-blue/8 via-card to-violet/4 overflow-hidden flex flex-col gap-5 h-full min-h-100">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-violet/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="text-blue">
          <ServiceIcon kind={service.kind} size={36} />
        </div>
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-blue border border-blue/30 bg-blue/10 rounded-full px-2.5 py-1">
          ⌑ Featured
        </span>
      </div>

      <div className="relative">
        <h3 className="font-display font-medium text-foreground leading-[1.1] text-[clamp(22px,2.2vw,30px)]">
          {service.title}
        </h3>
        <p className="font-sans text-[13px] text-muted-foreground leading-[1.7] mt-3 max-w-105">
          {service.description}
        </p>
      </div>

      {service.points && service.points.length > 0 && (
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-2 mt-1">
          {service.points.map((p) => (
            <div key={p} className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="w-1 h-1 rounded-full bg-blue" />
              {p}
            </div>
          ))}
        </div>
      )}

      <div className="relative mt-auto grid grid-cols-1 gap-3 border-t border-foreground/6 pt-4 min-[420px]:grid-cols-3">
        <div>
          <div className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">Delivery</div>
          <div className="font-sans text-xs text-muted-foreground mt-1">{service.delivery ?? "Flexible"}</div>
        </div>
        <div>
          <div className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">Duration</div>
          <div className="font-sans text-xs text-muted-foreground mt-1">{service.duration ?? "—"}</div>
        </div>
        <div>
          <div className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">Starts</div>
          <div className="font-sans text-xs text-blue mt-1">{service.priceHint ?? "By quote"}</div>
        </div>
      </div>

      <a
        href="#contact"
        className="relative inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-xs font-semibold bg-primary brand-fill text-primary-foreground hover:opacity-90 transition-opacity self-start"
      >
        Discuss a brief <span aria-hidden>→</span>
      </a>
    </div>
  );
}
