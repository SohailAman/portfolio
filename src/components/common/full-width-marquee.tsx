import * as React from "react";
import { cn } from "@/lib/utils";

type MarqueeItem = {
  key: string;
  content: React.ReactNode;
};

/**
 * FullWidthMarquee — edge-to-edge seamless scroll, same pattern as hero ticker.
 */
export function FullWidthMarquee({
  items,
  duration = 32,
  className,
  itemClassName,
}: {
  items: MarqueeItem[];
  duration?: number;
  className?: string;
  itemClassName?: string;
}) {
  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-white/[0.06] bg-[var(--color-bg2)]/70 backdrop-blur-sm py-3",
        className,
      )}
    >
      <div
        className="flex w-max animate-marquee items-center gap-4"
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((item, i) => (
          <div
            key={`${item.key}-${i}`}
            className={cn("flex-shrink-0", itemClassName)}
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
