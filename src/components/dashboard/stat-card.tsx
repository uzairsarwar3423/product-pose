"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ArrowUpRight, ArrowDownRight, LucideIcon } from "lucide-react"

interface StatCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    description: string
    trend?: {
        value: number
        isPositive: boolean
    }
    loading?: boolean
}

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
    trend,
    loading = false
}: StatCardProps) {
    if (loading) {
        return (
            <div className="card-premium animate-pulse space-y-4">
                <div className="flex items-center justify-between">
                    <div className="h-4 w-24 bg-surface-hover rounded" />
                    <div className="h-10 w-10 bg-surface-hover rounded-xl" />
                </div>
                <div className="h-8 w-16 bg-surface-hover rounded" />
                <div className="h-4 w-32 bg-surface-hover rounded" />
            </div>
        )
    }

    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="group relative"
        >
            {/* Border Gradient on Hover */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/50 to-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-[2px]" />

            <div className="card-premium relative bg-surface/80 backdrop-blur-sm overflow-hidden">
                {/* Decorative Background Icon */}
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                    <Icon size={120} />
                </div>

                <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-text-muted">{title}</span>
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-glow-sm group-hover:shadow-glow transition-all duration-300">
                        <Icon size={20} />
                    </div>
                </div>

                <div className="space-y-1 relative z-10">
                    <h3 className="text-3xl font-bold text-text-primary tracking-tight">
                        {value}
                    </h3>

                    <div className="flex items-center gap-2">
                        {trend && (
                            <div className={cn(
                                "flex items-center text-xs font-bold",
                                trend.isPositive ? "text-success" : "text-error"
                            )}>
                                {trend.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {trend.value}%
                            </div>
                        )}
                        <span className="text-xs text-text-muted">{description}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
