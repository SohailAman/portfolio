import { STATS } from "@/lib/data";
import { CountUp } from "./count-up";

export function HeroStats() {
  return (
    <div className="relative z-[2] grid grid-cols-2 border-t border-foreground/6 bg-bg/40 backdrop-blur-md sm:grid-cols-5">
      {STATS.map((s) => (
        <div
          key={s.label}
          className="min-w-0 border-b border-r border-foreground/6 px-4 py-2.5 last:col-span-2 sm:px-5 sm:py-3 sm:last:col-span-1 sm:last:border-r-0"
        >
          <div className="font-display font-medium text-[clamp(20px,2.4vw,28px)] tabular-nums tracking-[-0.04em] text-foreground leading-none">
            <span className="sr-only">{Number.parseInt(s.num, 10).toLocaleString("en-US")}{s.suffix || s.num.replace(/^\d+/, "")}</span>
            <CountUp value={Number.parseInt(s.num, 10)} />
            <span aria-hidden="true" className="text-blue">{s.suffix || s.num.replace(/^\d+/, "")}</span>
          </div>
          <div className="font-sans text-xs text-muted-foreground mt-1.5">{s.label}</div>
          <div className="font-mono text-xs text-muted-foreground mt-0.5">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}
