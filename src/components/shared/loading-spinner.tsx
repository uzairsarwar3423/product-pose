import { cn } from "@/lib/utils"

interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg"
}

export function LoadingSpinner({ size = "md", className, ...props }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "size-4 border-2",
        md: "size-8 border-3",
        lg: "size-12 border-4",
    }

    return (
        <div className={cn("flex items-center justify-center", className)} {...props}>
            <div
                className={cn(
                    "animate-spin rounded-full border-t-primary border-r-transparent border-b-secondary border-l-transparent",
                    sizeClasses[size]
                )}
            />
        </div>
    )
}
