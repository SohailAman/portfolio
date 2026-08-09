import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ rating = 5, size = 12, className }: { rating?: number; size?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < rating;
        return (
          <Star
            key={i}
            size={size}
            strokeWidth={1.4}
            className={
              filled
                ? "fill-[var(--color-amber)] text-[var(--color-amber)]"
                : "text-white/20"
            }
          />
        );
      })}
    </div>
  );
}
