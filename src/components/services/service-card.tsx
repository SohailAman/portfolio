import { cn } from "@/lib/utils";
import { ServiceIcon } from "./icons";
import type { Service } from "@/types";

/** ServiceCard — compact card, click to expand. */
export function ServiceCard({
  service,
  active,
  onClick,
}: {
  service: Service;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group relative p-5 rounded-xl border text-left min-h-[180px] flex flex-col",
        "transition-all overflow-hidden",
        active
          ? "border-[var(--color-blue)]/45 bg-[var(--color-blue)]/[0.05] ring-1 ring-[var(--color-blue)]/30"
          : "border-white/[0.06] bg-[var(--color-card)] hover:border-[var(--color-blue)]/30",
      )}
    >
      {/* corner glow */}
      <div
        aria-hidden
        className={cn(
          "absolute -top-12 -right-12 w-24 h-24 rounded-full bg-[var(--color-blue)]/0 blur-2xl transition-colors pointer-events-none",
          active ? "bg-[var(--color-blue)]/30" : "group-hover:bg-[var(--color-blue)]/20",
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="text-[var(--color-blue)]">
          <ServiceIcon kind={service.kind} size={22} />
        </div>
        {service.priceHint && (
          <span className="font-mono text-[9px] text-white/30 tracking-[0.14em] uppercase">
            {service.priceHint}
          </span>
        )}
      </div>

      <h3 className="font-display font-medium text-[13px] text-white leading-tight mt-3">
        {service.title}
      </h3>
      <p className="font-sans text-[11px] text-white/45 leading-[1.6] mt-1.5 line-clamp-3">
        {service.description}
      </p>

      <div className="mt-auto pt-3 flex items-center justify-between">
        <span className="font-mono text-[9px] text-white/30 tracking-[0.14em] uppercase">
          {active ? "▾ expanded" : "▸ tap to expand"}
        </span>
        {service.points && service.points.length > 0 && (
          <span className="font-mono text-[9px] text-white/30">
            {service.points.length} capabilities
          </span>
        )}
      </div>
    </button>
  );
}
