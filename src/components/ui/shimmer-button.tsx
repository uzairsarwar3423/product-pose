"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"

export function ShimmerButton({ className, ...props }: ButtonProps) {
    return (
        <Button
            className={cn(
                "relative overflow-hidden bg-[var(--background-image-gradient-primary)] transition-all hover:scale-105 active:scale-95",
                "before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shimmer",
                className
            )}
            {...props}
        />
    )
}
