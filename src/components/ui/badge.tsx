import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono text-[0.6875rem] tracking-[0.18em] uppercase font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-gf-primary/30 bg-gf-primary/10 text-gf-primary",
        dark:
          "border-[rgba(8,145,209,0.3)] bg-[rgba(8,145,209,0.1)] text-[rgba(8,145,209,0.9)]",
        secondary:
          "border-border bg-muted text-muted-foreground",
        outline:
          "border-border bg-transparent text-foreground",
      },
      size: {
        default: "px-3 py-1",
        sm: "px-2.5 py-0.5 text-[0.625rem]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
