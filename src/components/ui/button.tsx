import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-[0.04em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-ring",
  {
    variants: {
      variant: {
        primary:
          "bg-omnqor-accent text-white hover:bg-omnqor-accent-bright rounded-sm px-5 shadow-[0_0_0_1px_rgba(0,122,255,0.35),0_10px_30px_rgba(0,122,255,0.18)] hover:shadow-[0_0_0_1px_rgba(26,140,255,0.5),0_14px_36px_rgba(0,122,255,0.28)]",
        secondary:
          "bg-white/[0.02] text-omnqor-silver border border-white/15 hover:border-white/35 hover:bg-white/[0.05] rounded-sm backdrop-blur-sm",
        ghost:
          "bg-transparent text-omnqor-muted hover:text-omnqor-text hover:bg-white/[0.04] rounded-sm",
        danger:
          "bg-omnqor-danger/15 text-omnqor-danger hover:bg-omnqor-danger/25 rounded-sm",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-5",
        lg: "h-12 px-7 text-[0.95rem]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
