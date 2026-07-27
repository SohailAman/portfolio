import * as React from "react";
import { cn } from "@/lib/utils";

/** GridPattern — a subtle perspective grid used as section backdrop. */
export function GridPattern({
  className,
  size = 52,
  color = "rgba(85,120,240,0.04)",
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  const [c1, c2] = color.split(",");
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: `linear-gradient(${c1},${c2} 1px, transparent 1px), linear-gradient(90deg, ${c1},${c2} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        transform: "perspective(900px) rotateX(16deg)",
        transformOrigin: "50% 100%",
      }}
    />
  );
}
