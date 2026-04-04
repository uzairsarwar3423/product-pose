import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

export function LoadingSkeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <Skeleton
            className={cn(
                "bg-surface/50 rounded-xl relative overflow-hidden",
                "after:absolute after:inset-0 after:-translate-x-full after:bg-gradient-to-r after:from-transparent after:via-white/5 after:to-transparent after:animate-shimmer",
                className
            )}
            {...props}
        />
    )
}
