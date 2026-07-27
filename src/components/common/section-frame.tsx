import * as React from "react";
import { cn } from "@/lib/utils";
import { VerticalLabel } from "./vertical-label";

/**
 * SectionFrame — the standard "section with a 68px vertical-label rail" wrapper.
 * Uses `items-center` so the inner content sits vertically centred in the
 * 100vh snap-stop, not pinned to the top.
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
        "snap-s flex border-t border-white/[0.06]",
        surfaceClass,
        className,
      )}
    >
      <div className="w-[68px] flex-shrink-0 border-r border-white/[0.06] flex items-center justify-center bg-[var(--color-bg2)]">
        <VerticalLabel>{label}</VerticalLabel>
      </div>
      <div className="flex-1 section-pad flex items-center">{children}</div>
    </section>
  );
}
