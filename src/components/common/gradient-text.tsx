import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * GradientText — applies the brand gradient as text fill.
 * Renders a `<span>` by default; pass `as` to swap the tag.
 */
export function GradientText({
  as: Tag = "span",
  className,
  children,
}: {
  as?: "span" | "h1" | "h2" | "h3" | "p";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "bg-gradient-to-r from-[#5578F0] via-[#8B5CF6] to-[#22C4CF] bg-clip-text text-transparent italic",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
