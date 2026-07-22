import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ShieldCheck, BadgeCheck, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
  {
    variants: {
      variant: {
        verified: "bg-primary/10 text-primary ring-primary/20",
        licensed: "bg-success/10 text-success-dark ring-success/20",
        available: "bg-success/10 text-success-dark ring-success/25",
        featured: "bg-accent/10 text-accent-dark ring-accent/20",
        neutral: "bg-ink/5 text-ink-soft ring-ink/10",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

const icons = {
  verified: BadgeCheck,
  licensed: ShieldCheck,
  available: Clock,
  featured: Star,
  neutral: null,
} as const;

const labels: Record<string, string> = {
  verified: "Verified",
  licensed: "Licensed",
  available: "Available",
  featured: "Featured",
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  label?: string;
  icon?: boolean;
}

function Badge({ className, variant, label, icon = true, ...props }: BadgeProps) {
  const Icon = variant ? icons[variant] : null;
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {icon && Icon && <Icon className="size-3.5" strokeWidth={2.5} />}
      {label ?? (variant ? labels[variant] : "")}
    </span>
  );
}

export { Badge, badgeVariants };
