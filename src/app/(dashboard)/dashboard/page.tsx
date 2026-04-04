"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
    Zap,
    Image as ImageIcon,
    TrendingUp,
    Heart,
    Sparkles,
    Upload,
    ArrowRight,
    Play,
    Plus,
    Layers
} from "lucide-react"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSession } from "@/lib/auth/client"

const chartData = [
    { name: "Mon", count: 12 },
    { name: "Tue", count: 18 },
    { name: "Wed", count: 15 },
    { name: "Thu", count: 25 },
    { name: "Fri", count: 20 },
    { name: "Sat", count: 32 },
    { name: "Sun", count: 28 },
]

export default function DashboardPage() {
    const { data: session } = useSession()
    const user = session?.user

    const stats = [
        {
            title: "Total Generations",
            value: "1,284",
            icon: ImageIcon,
            description: "Lifetime total",
            trend: { value: 12, isPositive: true }
        },
        {
            title: "This Month",
            value: "432",
            icon: TrendingUp,
            description: "Target: 500",
            trend: { value: 8, isPositive: true }
        },
        {
            title: "Credits Remaining",
            value: (user as any)?.credits ?? 0,
            icon: Zap,
            description: "Renew in 12 days",
        },
        {
            title: "Favorites",
            value: "48",
            icon: Heart,
            description: "Saved generations",
            trend: { value: 2, isPositive: false }
        },
    ]

    return (
        <div className="space-y-10">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight">
                        Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0]}!</span>
                    </h1>
                    <p className="text-text-muted mt-1">
                        Here's what's happening with your product photography today.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="border-border/50 hover:bg-surface-hover">
                        View Tutorial
                    </Button>
                    <Button className="bg-primary text-background hover:bg-primary/90 shadow-glow-sm">
                        <Plus className="mr-2 h-4 w-4" /> New Project
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <StatCard key={idx} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Usage Chart */}
                <div className="lg:col-span-8 card-premium bg-surface/50 p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-text-primary">Generation Activity</h3>
                            <p className="text-sm text-text-muted">Analysis of the last 7 days</p>
                        </div>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            Live Updates
                        </Badge>
                    </div>

                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--color-surface)',
                                        borderColor: 'var(--color-border)',
                                        borderRadius: '12px',
                                        color: 'var(--color-text-primary)'
                                    }}
                                    cursor={{ stroke: 'var(--color-primary)', strokeWidth: 2 }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="count"
                                    stroke="var(--color-primary)"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorCount)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Quick Actions / Recent activity */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="card-premium bg-surface/50 p-6 space-y-4">
                        <h3 className="text-lg font-bold text-text-primary">Quick Actions</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <Button variant="ghost" className="justify-start hover:bg-primary/10 hover:text-primary transition-all group">
                                <div className="h-8 w-8 rounded-lg bg-surface flex items-center justify-center mr-3 group-hover:bg-primary/20">
                                    <Sparkles size={16} />
                                </div>
                                <span className="flex-1 text-left">Generate Single Pose</span>
                                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Button>
                            <Button variant="ghost" className="justify-start hover:bg-secondary/10 hover:text-secondary transition-all group">
                                <div className="h-8 w-8 rounded-lg bg-surface flex items-center justify-center mr-3 group-hover:bg-secondary/20">
                                    <Layers size={16} />
                                </div>
                                <span className="flex-1 text-left">Multi-Pose Studio</span>
                                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Button>
                            <Button variant="ghost" className="justify-start hover:bg-accent/10 hover:text-accent transition-all group">
                                <div className="h-8 w-8 rounded-lg bg-surface flex items-center justify-center mr-3 group-hover:bg-accent/20">
                                    <Upload size={16} />
                                </div>
                                <span className="flex-1 text-left">Upload Assets</span>
                                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Button>
                        </div>
                    </div>

                    <div className="card-premium bg-gradient-to-br from-surface to-background border-primary/20 p-6 overflow-hidden relative group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                            <Sparkles size={60} className="text-primary" />
                        </div>
                        <h4 className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Pro Tip</h4>
                        <p className="text-text-primary text-sm leading-relaxed mb-4">
                            Try using high-contrast backgrounds for better shadow generation in Multi-Pose mode.
                        </p>
                        <Button variant="link" className="text-primary p-0 h-auto font-bold text-xs uppercase tracking-tighter">
                            Learn More →
                        </Button>
                    </div>
                </div>
            </div>

            {/* Recent Generations Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-text-primary tracking-tight">Recent Generations</h2>
                    <Button variant="link" className="text-primary font-semibold">
                        View All Gallery
                    </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className="aspect-square rounded-2xl bg-surface-hover border border-border/50 overflow-hidden relative group cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-background">
                                    <Play size={20} fill="currentColor" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-xs font-bold text-text-primary">Summer Bottle #{i}</p>
                                <p className="text-[10px] text-text-muted">2 hours ago</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
