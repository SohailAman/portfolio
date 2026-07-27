import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button — shadcn-style variant + size.
 * Renders a <button> by default. Wrap an <a> in <Button> by using `asChild` is
 * not implemented here; for now use one of the explicit link-style variants
 * directly, or wrap externally.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue)]/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-blue)] text-white hover:opacity-90",
        outline: "border border-white/15 text-white/70 hover:border-white/30 hover:text-white",
        ghost: "text-white/60 hover:text-white hover:bg-white/[0.04]",
        green: "border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10",
        violet: "bg-[var(--color-violet)] text-white hover:opacity-90",
      },
      size: {
        sm: "h-8 px-3 text-[11px]",
        md: "h-10 px-5 text-[12px]",
        lg: "h-11 px-6 text-[12px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
