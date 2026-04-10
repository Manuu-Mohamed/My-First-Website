import * as React from "react"
import { cn } from "@/lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
        variant === "outline"
          ? "border border-border/60 bg-background/80 text-foreground"
          : "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
        className
      )}
      {...props}
    />
  )
}
