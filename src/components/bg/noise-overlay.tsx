import * as React from "react";
import { cn } from "@/lib/utils";

/** NoiseOverlay — fixed full-viewport SVG noise layer used for film-grain. */
export function NoiseOverlay({ className, opacity = 0.5 }: { className?: string; opacity?: number }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 z-[60]", className)}
      style={{ opacity }}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" opacity="0.06" />
      </svg>
    </div>
  );
}
