import { TICKER_ITEMS } from "@/lib/data";

export function HeroMarquee() {
  return (
    <div className="relative z-[2] border-t border-white/[0.06] bg-[var(--color-bg2)]/70 backdrop-blur-sm py-2.5 overflow-hidden">
      <div className="flex gap-8 whitespace-nowrap animate-marquee" style={{ width: "max-content" }}>
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
          <span
            key={i}
            className="font-mono text-[10px] text-white/35 flex items-center gap-8"
          >
            <span>{t}</span>
            <span className="opacity-20">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
