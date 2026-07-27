import * as React from "react";
import { cn } from "@/lib/utils";

/** StatusPill — a small animated "Available · Gilgit Baltistan" pill. */
export function StatusPill({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/[0.08] bg-[var(--color-card)]/80 backdrop-blur-md hover:border-white/20 transition-colors",
        className,
      )}
    >
      <span className="relative flex w-1.5 h-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-green)] opacity-60 animate-ping" />
        <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[var(--color-green)]" />
      </span>
      <span className="font-mono text-[10px] text-white/80 tracking-[0.1em] uppercase">
        {label}
      </span>
    </span>
  );
}
