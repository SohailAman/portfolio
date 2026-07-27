import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Page-wide content container — centered, capped, padded.
 * Use as the outer wrapper for any section's main content.
 */
export function Container({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "w-full max-w-[1280px] mx-auto",
        "px-[clamp(20px,4vw,40px)]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
