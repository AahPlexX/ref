import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-fluid-sm font-medium",
  {
    variants: {
      tone: {
        neutral: "border-border bg-surface-muted text-foreground",
        verified: "border-verified/40 bg-verified-surface text-verified",
        conditional: "border-conditional/40 bg-conditional-surface text-conditional",
        inactive: "border-inactive/40 bg-inactive-surface text-inactive",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;
export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
