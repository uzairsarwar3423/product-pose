"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface GradientCardProps extends React.HTMLAttributes<HTMLDivElement> {
    gradientClassName?: string
}

export function GradientCard({
    className,
    gradientClassName,
    children,
    ...props
}: GradientCardProps) {
    return (
        <div
            className={cn(
                "relative rounded-xl border border-border bg-surface/50 p-6 transition-all hover:bg-surface/80 hover:shadow-glow",
                className
            )}
            {...props}
        >
            <div
                className={cn(
                    "absolute inset-px -z-10 rounded-[11px] bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50",
                    gradientClassName
                )}
            />
            {children}
        </div>
    )
}
