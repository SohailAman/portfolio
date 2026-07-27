import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-white/10 bg-white/[0.04] text-white/70",
        blue:   "border-[var(--color-blue)]/30 bg-[var(--color-blue)]/10 text-[var(--color-blue)]",
        violet: "border-[var(--color-violet)]/30 bg-[var(--color-violet)]/10 text-[var(--color-violet)]",
        teal:   "border-[var(--color-teal)]/30 bg-[var(--color-teal)]/10 text-[var(--color-teal)]",
        green:  "border-[var(--color-green)]/30 bg-[var(--color-green)]/10 text-[var(--color-green)]",
        amber:  "border-[var(--color-amber)]/30 bg-[var(--color-amber)]/10 text-[var(--color-amber)]",
        outline: "border-white/10 text-white/55",
      },
      size: {
        sm: "h-5 px-2 text-[9px]",
        md: "h-6 px-2.5 text-[10px]",
        lg: "h-7 px-3 text-[10px]",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
