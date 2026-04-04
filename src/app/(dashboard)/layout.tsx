"use client"

import * as React from "react"
import { DashboardSidebar } from "../../components/layout/dashboard-sidebar"
import { DashboardHeader } from "../../components/layout/dashboard-header"
import { cn } from "@/lib/utils"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false)

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar */}
            <DashboardSidebar
                isCollapsed={isSidebarCollapsed}
                onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />

            {/* Main Content Area */}
            <div className="flex flex-1 flex-col transition-all duration-300">
                <DashboardHeader onMenuClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />

                <main className="flex-1 overflow-y-auto bg-grid relative custom-scrollbar">
                    {/* Background Decorative Glow */}
                    <div className="absolute inset-0 bg-gradient-glow opacity-10 pointer-events-none" />

                    <div className="relative z-10 p-6 md:p-8 lg:p-10 max-w-(--breakpoint-2xl) mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
