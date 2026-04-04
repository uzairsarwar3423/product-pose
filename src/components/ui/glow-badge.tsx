import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge, type BadgeProps } from "@/components/ui/badge"

export function GlowBadge({ className, variant, ...props }: BadgeProps) {
    return (
        <Badge
            className={cn(
                "shadow-glow-cyan border-none bg-secondary/20 text-secondary-300 font-bold tracking-wide",
                className
            )}
            variant={variant}
            {...props}
        />
    )
}
