import * as React from "react";
import { cn } from "@/lib/utils";
import { VerticalLabel } from "./vertical-label";

/**
 * SectionFrame — the standard "section with a 68px vertical-label rail" wrapper.
 * On desktop the label is a vertical rail on the left edge; on mobile it
 * collapses to a small horizontal label above the content so the section
 * doesn't waste a third of the screen.
 *
 * Inner content is `items-center` so it sits vertically centred in the
 * 100vh snap-stop instead of being pinned to the top.
 */
export function SectionFrame({
  id,
  label,
  className,
  children,
  surface = "default",
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
  surface?: "default" | "raised" | "muted";
}) {
  const surfaceClass =
    surface === "raised"
      ? "bg-[var(--color-bg2)]/30"
      : surface === "muted"
        ? "bg-[var(--color-bg2)]"
        : "bg-[var(--color-bg)]";

  return (
    <section
      id={id}
      className={cn(
        "snap-s relative flex flex-col lg:flex-row border-t border-white/[0.06]",
        surfaceClass,
        className,
      )}
    >
      {/* Desktop vertical rail (left) — hidden on mobile */}
      <div className="hidden lg:flex w-[68px] flex-shrink-0 border-r border-white/[0.06] items-center justify-center bg-[var(--color-bg2)]">
        <VerticalLabel>{label}</VerticalLabel>
      </div>

      {/* Mobile top bar — small horizontal label */}
      <div className="lg:hidden flex items-center justify-between px-5 py-2.5 border-b border-white/[0.06] bg-[var(--color-bg2)]/60">
        <span className="font-mono uppercase tracking-[0.2em] text-[9px] text-white/35">
          {label}
        </span>
        <span className="font-mono text-[9px] text-white/25 tracking-[0.18em]">
          /scroll
        </span>
      </div>

      <div className="flex-1 section-pad flex items-center min-h-0">{children}</div>
    </section>
  );
}
