import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border border-white/[0.06] bg-[var(--color-card)] px-3 py-2 text-[12px] text-white placeholder:text-white/30",
        "focus-visible:outline-none focus-visible:border-[var(--color-blue)]/50 focus-visible:ring-1 focus-visible:ring-[var(--color-blue)]/30",
        "disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[120px] w-full rounded-lg border border-white/[0.06] bg-[var(--color-card)] px-3 py-2.5 text-[12px] text-white placeholder:text-white/30",
        "focus-visible:outline-none focus-visible:border-[var(--color-blue)]/50 focus-visible:ring-1 focus-visible:ring-[var(--color-blue)]/30",
        "disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-y",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "font-mono text-[10px] uppercase tracking-[0.18em] text-white/40",
        className,
      )}
      {...props}
    />
  ),
);
Label.displayName = "Label";
