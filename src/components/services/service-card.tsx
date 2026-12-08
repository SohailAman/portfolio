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
        "group relative compact-card-inset rounded-xl border text-left sm:min-h-45 flex flex-col",
        "transition-all overflow-hidden",
        active
          ? "border-blue/45 bg-blue/5 ring-1 ring-blue/30"
          : "border-foreground/6 bg-card hover:border-blue/30",
      )}
    >
      {/* corner glow */}
      <span
        aria-hidden
        className={cn(  
          "absolute -top-12 -right-12 w-24 h-24 rounded-full bg-blue/0 blur-2xl transition-colors pointer-events-none",
          active ? "bg-blue/30" : "group-hover:bg-blue/20",
        )}
      />

      <span className="flex items-start justify-between gap-3">
        <span className="text-blue">
          <ServiceIcon kind={service.kind} size={22} />
        </span>
        {service.priceHint && (
          <span className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase">
            {service.priceHint}
          </span>
        )}
      </span>

      <h3 className="font-display font-medium text-[13px] text-foreground leading-tight mt-3">
        {service.title}
      </h3>
      <p className="font-sans text-xs text-muted-foreground leading-[1.6] mt-1.5 line-clamp-3">
        {service.description}
      </p>

      <span className="mt-auto pt-3 flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase">
          {active ? "▾ expanded" : "▸ tap to expand"}
        </span>
        {service.points && service.points.length > 0 && (
          <span className="font-mono text-xs text-muted-foreground">
            {service.points.length} capabilities
          </span>
        )}
      </span>
    </button>
  );
}
