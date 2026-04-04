"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { GradientCard } from "@/components/ui/gradient-card"
import { GlowBadge } from "@/components/ui/glow-badge"
import { AnimatedProgress } from "@/components/ui/animated-progress"
import { Navbar } from "@/components/layout/navbar"
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { LoadingSkeleton } from "@/components/shared/loading-skeleton"
import { EmptyState } from "@/components/shared/empty-state"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export default function TestUIPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="flex h-screen pt-20">
                <DashboardSidebar />

                <main className="flex-1 overflow-y-auto p-8">
                    <div className="mb-12">
                        <h1 className="gradient-text mb-4 text-4xl font-extrabold tracking-tight">Premium UI Showcase</h1>
                        <p className="text-text-secondary">Testing custom Shadcn components with purple gradient theme.</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {/* Cards Section */}
                        <section className="space-y-6">
                            <h2 className="text-xl font-bold">Containers & Cards</h2>
                            <GradientCard>
                                <h3 className="mb-2 font-bold text-lg">Gradient Card</h3>
                                <p className="text-sm text-text-secondary">A premium card with a subtle inner glow and gradient border effect.</p>
                            </GradientCard>

                            <Card className="glass border-white/10">
                                <CardHeader>
                                    <CardTitle>Glass Card</CardTitle>
                                    <CardDescription>Standard card with glassmorphic effect.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-text-secondary">Using standard Shadcn card with a custom glass class.</p>
                                </CardContent>
                            </Card>
                        </section>

                        {/* Buttons Section */}
                        <section className="space-y-6">
                            <h2 className="text-xl font-bold">Buttons & Actions</h2>
                            <div className="flex flex-wrap gap-4">
                                <Button>Primary Gradient</Button>
                                <ShimmerButton>Shimmer Effect</ShimmerButton>
                                <Button variant="outline">Outline Primary</Button>
                                <Button variant="secondary">Secondary</Button>
                                <Button variant="destructive">Destructive</Button>
                                <Button variant="ghost">Ghost</Button>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <GlowBadge>New Feature</GlowBadge>
                                <GlowBadge className="bg-primary/20 text-primary shadow-glow">Premium</GlowBadge>
                            </div>
                        </section>

                        {/* Form Section */}
                        <section className="space-y-6">
                            <h2 className="text-xl font-bold">Forms & Input</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" placeholder="enter@email.com" className="bg-surface/50 border-white/10" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="progress">Generation Progress</Label>
                                    <AnimatedProgress value={65} className="mt-2" />
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Feedback & Loading */}
                    <section className="mt-12 space-y-8">
                        <h2 className="text-xl font-bold">Feedback & Loading States</h2>
                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="flex items-center gap-8 glass p-8 rounded-2xl border-white/10">
                                <LoadingSpinner size="lg" />
                                <LoadingSpinner size="md" />
                                <LoadingSpinner size="sm" />
                                <span className="text-text-secondary">Custom multi-tone spinners</span>
                            </div>
                            <div className="space-y-4">
                                <LoadingSkeleton className="h-12 w-full" />
                                <LoadingSkeleton className="h-32 w-full" />
                            </div>
                        </div>

                        <EmptyState
                            title="No generations yet"
                            description="Start by selecting a pose template or uploading your own character image."
                            actionLabel="Create First Pose"
                        />
                    </section>

                    {/* Tabs Section */}
                    <section className="mt-12 mb-20 space-y-6">
                        <h2 className="text-xl font-bold">Tabs Navigation</h2>
                        <Tabs defaultValue="all" className="w-full">
                            <TabsList className="bg-surface/50 border border-white/10 p-1">
                                <TabsTrigger value="all" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">All Generations</TabsTrigger>
                                <TabsTrigger value="recent" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Recent</TabsTrigger>
                                <TabsTrigger value="favorites" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Favorites</TabsTrigger>
                            </TabsList>
                            <TabsContent value="all" className="mt-6 border border-white/10 rounded-xl p-8 bg-surface/20">
                                <p className="text-center text-text-secondary italic">Your generation history will appear here.</p>
                            </TabsContent>
                        </Tabs>
                    </section>
                </main>
            </div>
        </div>
    )
}
