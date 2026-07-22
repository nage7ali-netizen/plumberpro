import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.55)] hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(0,102,255,0.6)] focus-visible:ring-primary",
        secondary:
          "bg-white text-ink border border-line shadow-soft hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-primary",
        accent:
          "bg-accent text-white shadow-[0_8px_20px_-6px_rgba(255,109,0,0.55)] hover:bg-accent-dark hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(255,109,0,0.6)] focus-visible:ring-accent",
        ghost:
          "bg-transparent text-ink hover:bg-ink/5 focus-visible:ring-primary",
        danger:
          "bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5 shadow-[0_8px_20px_-6px_rgba(220,38,38,0.5)] focus-visible:ring-red-600",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6",
        lg: "h-14 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
