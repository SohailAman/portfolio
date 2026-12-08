import { SKILLS } from "@/lib/data";
import type { Skill } from "@/types";
import { groupStyle } from "./skill-card";

/**
 * PrimaryStack — the "live tech stack" featured bar.
 *
 *   • Mobile: horizontal snap-scroll (one card per swipe, native-app feel)
 *   • Desktop: 5-column grid
 *
 * Each tile is a console-style card with a pulsing dot, level meter and
 * a fake "active projects" stat. No emoji, all numeric.
 */

const ACTIVE_PROJECTS: Record<string, number> = {
  TypeScript: 14,
  JavaScript: 9,
  "Next.js": 11,
  React: 13,
  "Node.js": 5,
};

const VERSIONS: Record<string, string> = {
  TypeScript: "5.6",
  JavaScript: "ES2024",
  "Next.js": "15.x",
  React: "19",
  "Node.js": "20 LTS",
};

const SINCE: Record<string, string> = {
  TypeScript: "2021",
  JavaScript: "2021",
  React: "2021",
  "Next.js": "2022",
  "Node.js": "2022",
};

export function PrimaryStack({ items }: { items: Skill[] }) {
  return (
    <div className="relative rounded-2xl border border-foreground/8 bg-card overflow-hidden">
      {/* Top status row */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-foreground/6 bg-bg2/40">
        <div className="flex items-center gap-2">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green opacity-60 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-green" />
          </span>
          <span className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">
            live · production stack
          </span>
        </div>
        <span className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase hidden sm:inline">
          ↻ synced 2 min ago
        </span>
      </div>

      {/* Mobile: horizontal snap scroll. Desktop: 5-col grid. */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory p-2.5 lg:grid lg:grid-cols-5 lg:gap-0 lg:p-0 lg:overflow-visible lg:snap-none">
        {items.map((s) => {
          const g = groupStyle(s.group);
          const active = ACTIVE_PROJECTS[s.name] ?? 0;
          const v = VERSIONS[s.name] ?? "—";
          const since = SINCE[s.name] ?? "2022";
          return (
            <div
              key={s.name}
              className="relative snap-start shrink-0 w-[200px] sm:w-[220px] compact-card-inset flex flex-col gap-2 sm:gap-3 rounded-xl bg-bg2/30 border border-foreground/4 lg:rounded-none lg:border-0 lg:bg-transparent lg:w-auto lg:shrink lg:divide-x lg:divide-y-0 lg:divide-foreground/6 hover:bg-foreground/[0.02] transition-colors group"
            >
              {/* corner glow */}
              <div
                aria-hidden
                className="absolute top-0 right-0 w-12 h-12 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity"
                style={{ background: g.color }}
              />
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-xs tracking-[0.16em] uppercase"
                  style={{ color: `${g.color}` }}
                >
                  {s.group}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-green shadow-[0_0_4px_var(--color-green)]" />
              </div>

              <div>
                <div className="font-display font-medium text-foreground text-[18px] leading-tight">
                  {s.name}
                </div>
                <div className="font-mono text-xs text-muted-foreground mt-0.5">
                  v{v} · {s.level}% confidence
                </div>
              </div>

              {/* level bar */}
              <div className="h-1 rounded-full bg-foreground/4 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${s.level}%`,
                    background: `linear-gradient(90deg, ${g.color} 0%, transparent 100%)`,
                    boxShadow: `0 0 8px ${g.color}66`,
                  }}
                />
              </div>

              <div className="flex items-end justify-between mt-auto">
                <div>
                  <div className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase">
                    Active
                  </div>
                  <div className="font-display text-foreground text-[15px] leading-none mt-1">
                    {active}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase">
                    Since
                  </div>
                  <div className="font-mono text-muted-foreground text-xs mt-1">
                    {since}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
