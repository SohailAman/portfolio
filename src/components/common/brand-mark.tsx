import * as React from "react";
import { cn } from "@/lib/utils";
import { GradientText } from "./gradient-text";

/**
 * BrandMark — the "V" tile + "VibeDev" wordmark used in the nav.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 px-3 py-2 rounded-full border border-white/[0.06] bg-[var(--color-card)]/80 backdrop-blur-md",
        className,
      )}
    >
      <span
        aria-hidden
        className="w-7 h-7 grid place-items-center rounded-md border border-white/10 bg-[var(--color-card)] font-display font-extrabold text-[12px] text-white"
      >
        V
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display font-bold text-[12px] tracking-tight">
          Vibe<GradientText as="span" className="not-italic">Dev</GradientText>
        </span>
        <span className="font-mono text-[8px] tracking-[0.18em] text-white/40 uppercase">
          Sohail · Aman
        </span>
      </span>
    </span>
  );
}
