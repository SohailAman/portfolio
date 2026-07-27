import { ABOUT } from "@/lib/data";
import type { AboutProfile } from "@/types";
import { Avatar } from "./avatar";

const toneClass: Record<NonNullable<AboutProfile["facts"][number]["tone"]>, string> = {
  default: "text-white",
  blue: "text-[var(--color-blue)]",
  green: "text-[var(--color-green)]",
  muted: "text-white/55",
};

export function ProfileCard() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[var(--color-blue)]/20 via-transparent to-[var(--color-violet)]/20 pointer-events-none"
      />
      <div className="relative rounded-2xl border border-white/[0.08] bg-[var(--color-card)] overflow-hidden">
        {/* terminal-style header */}
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/40 tracking-[0.18em] uppercase">
            /etc/profile
          </span>
          <span className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-white/10" />
            <span className="w-2 h-2 rounded-full bg-white/10" />
            <span className="w-2 h-2 rounded-full bg-[var(--color-green)]" />
          </span>
        </div>

        {/* avatar + body */}
        <div className="p-5 flex items-center gap-4 border-b border-white/[0.06]">
          <Avatar photo={ABOUT.photo} initials="SA" size={64} className="!shadow-none shrink-0" />
          <div className="min-w-0">
            <div className="font-display font-medium text-white text-[15px] truncate">
              Sohail Aman
            </div>
            <div className="font-mono text-[10px] text-white/40 mt-0.5 truncate">
              senior frontend · gilgit
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)] shadow-[0_0_6px_var(--color-green)]" />
              <span className="font-mono text-[9px] text-[var(--color-green)] tracking-[0.18em] uppercase">
                available
              </span>
            </div>
          </div>
        </div>

        {/* facts table */}
        <div className="divide-y divide-white/[0.05]">
          {ABOUT.facts.map((row) => (
            <div
              key={row.k}
              className="grid grid-cols-[90px_1fr] items-center gap-3 px-5 py-2.5"
            >
              <span className="font-mono text-[9px] text-white/35 uppercase tracking-[0.16em]">
                {row.k}
              </span>
              <span
                className={`font-sans text-[12px] font-medium truncate ${
                  toneClass[row.tone ?? "default"]
                }`}
              >
                {row.v}
              </span>
            </div>
          ))}
        </div>

        {/* socials row */}
        <div className="px-5 py-3 border-t border-white/[0.06] bg-[var(--color-bg2)]/60 flex items-center justify-between flex-wrap gap-2">
          {ABOUT.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-mono text-[9px] text-white/50 hover:text-white tracking-[0.14em] uppercase transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
