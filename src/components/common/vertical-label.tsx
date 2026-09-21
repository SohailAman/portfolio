import * as React from "react";
import { cn } from "@/lib/utils";

/** Vertical text label used in the left rail of each section. */
export function VerticalLabel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-white/55",
        "[writing-mode:vertical-rl]",
        className,
      )}
    >
      {children}
    </span>
  );
}
