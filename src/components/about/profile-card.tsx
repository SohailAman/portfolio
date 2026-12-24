import { ABOUT } from "@/lib/data";
import type { AboutProfile } from "@/types";

const toneClass: Record<NonNullable<AboutProfile["facts"][number]["tone"]>, string> = {
  default: "text-foreground",
  blue: "text-blue",
  green: "text-green",
  muted: "text-muted-foreground",
};

export function ProfileCard() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-linear-to-br from-blue/20 via-transparent to-violet/20 pointer-events-none"
      />
      <div className="relative rounded-2xl border border-foreground/8 bg-card overflow-hidden">
        {/* terminal-style header */}
        <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-foreground/6 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">
            /etc/profile
          </span>
          <span className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-foreground/10" />
            <span className="w-2 h-2 rounded-full bg-foreground/10" />
            <span className="w-2 h-2 rounded-full bg-green" />
          </span>
        </div>

        {/* avatar + body */}
        <div className="compact-card-inset flex items-center gap-3 sm:gap-4 border-b border-foreground/6">
          <div className="min-w-0">
            <div className="font-display font-medium text-foreground text-[15px] truncate">
              Sohail Aman
            </div>
            <div className="font-mono text-xs text-muted-foreground mt-0.5 truncate">
              web &amp; mobile app developer
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green shadow-[0_0_6px_var(--color-green)]" />
              <span className="font-mono text-xs text-green tracking-[0.18em] uppercase">
                available
              </span>
            </div>
          </div>
        </div>

        {/* facts table */}
        <div className="divide-y divide-foreground/5">
          {ABOUT.facts.map((row) => (
            <div
              key={row.k}
              className="grid grid-cols-[90px_1fr] items-center gap-2 px-4 py-2 sm:gap-3 sm:px-5 sm:py-2.5"
            >
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
                {row.k}
              </span>
              <span
                className={`font-sans text-sm font-medium truncate ${
                  toneClass[row.tone ?? "default"]
                }`}
              >
                {row.v}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
