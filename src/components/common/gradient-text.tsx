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
        "brand-text text-blue italic",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
