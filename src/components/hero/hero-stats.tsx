import { STATS } from "@/lib/data";

export function HeroStats() {
  return (
    <div className="relative z-[2] flex border-t border-white/[0.06] bg-[var(--color-bg)]/40 backdrop-blur-md">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`flex-1 px-4 py-4 ${i < STATS.length - 1 ? "border-r border-white/[0.06]" : ""}`}
        >
          <div className="font-display font-medium text-[clamp(20px,2.4vw,28px)] tracking-[-0.04em] text-white leading-none">
            {s.num}
            <span className="text-[var(--color-blue)]">{s.suffix}</span>
          </div>
          <div className="font-sans text-[10px] text-white/60 mt-1.5">{s.label}</div>
          <div className="font-mono text-[9px] text-white/30 mt-0.5">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}
