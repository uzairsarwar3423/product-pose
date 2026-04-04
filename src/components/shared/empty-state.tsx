import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Ghost, PlusCircle } from "lucide-react"

interface EmptyStateProps {
    title: string
    description: string
    actionLabel?: string
    onAction?: () => void
    icon?: React.ReactNode
    className?: string
}

export function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center p-12 text-center glass rounded-2xl border-white/5",
                className
            )}
        >
            <div className="mb-6 rounded-full bg-primary/10 p-6 text-primary shadow-glow">
                {icon || <Ghost size={48} />}
            </div>
            <h3 className="mb-2 text-2xl font-bold tracking-tight text-text-primary">{title}</h3>
            <p className="mb-8 max-w-xs text-text-secondary">{description}</p>
            {actionLabel && (
                <Button onClick={onAction} className="h-11 px-6 font-semibold">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    {actionLabel}
                </Button>
            )}
        </div>
    )
}
