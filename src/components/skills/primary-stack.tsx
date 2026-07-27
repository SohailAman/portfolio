import { SKILLS } from "@/lib/data";
import type { Skill } from "@/types";
import { groupStyle } from "./skill-card";

/**
 * PrimaryStack — the "live tech stack" featured bar.
 * The first 5 primary skills are shown as large, animated "console tiles"
 * with a pulsing dot, level meter and a fake "active projects" stat.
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

export function PrimaryStack({ items }: { items: Skill[] }) {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-[var(--color-card)] overflow-hidden">
      {/* Top status row */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-[var(--color-bg2)]/40">
        <div className="flex items-center gap-2">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-green)] opacity-60 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[var(--color-green)]" />
          </span>
          <span className="font-mono text-[9px] text-white/40 tracking-[0.18em] uppercase">
            live · production stack
          </span>
        </div>
        <span className="font-mono text-[9px] text-white/30 tracking-[0.14em] uppercase">
          ↻ synced 2 min ago
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-white/[0.06]">
        {items.map((s) => {
          const g = groupStyle(s.group);
          const active = ACTIVE_PROJECTS[s.name] ?? 0;
          const v = VERSIONS[s.name] ?? "—";
          return (
            <div
              key={s.name}
              className="relative p-5 flex flex-col gap-3 group hover:bg-white/[0.02] transition-colors"
            >
              {/* corner glow */}
              <div
                aria-hidden
                className="absolute top-0 right-0 w-12 h-12 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity"
                style={{ background: g.color }}
              />
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[9px] tracking-[0.16em] uppercase"
                  style={{ color: `${g.color}` }}
                >
                  {s.group}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)] shadow-[0_0_4px_var(--color-green)]" />
              </div>

              <div>
                <div className="font-display font-medium text-white text-[18px] leading-tight">
                  {s.name}
                </div>
                <div className="font-mono text-[9px] text-white/35 mt-0.5">
                  v{v} · {s.level}% confidence
                </div>
              </div>

              {/* level bar */}
              <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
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
                  <div className="font-mono text-[8px] text-white/30 tracking-[0.14em] uppercase">
                    Active
                  </div>
                  <div className="font-display text-white text-[15px] leading-none mt-1">
                    {active}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[8px] text-white/30 tracking-[0.14em] uppercase">
                    Since
                  </div>
                  <div className="font-mono text-white/60 text-[10px] mt-1">
                    {s.name === "TypeScript" || s.name === "JavaScript"
                      ? "2021"
                      : s.name === "Next.js"
                        ? "2022"
                        : s.name === "React"
                          ? "2021"
                          : "2022"}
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
