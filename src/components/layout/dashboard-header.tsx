"use client"

import * as React from "react"
import { Search, Bell, Menu, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { UserNav } from "./user-nav"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { DashboardSidebar } from "./dashboard-sidebar"
import { cn } from "@/lib/utils"

interface DashboardHeaderProps {
    onMenuClick?: () => void
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full transition-all duration-200 border-b",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md border-border/50 shadow-sm"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="flex h-16 items-center justify-between px-6">
                {/* Mobile Menu & Search */}
                <div className="flex items-center gap-4 flex-1 max-w-xl">
                    <Sheet>
                        <SheetTrigger
                            render={
                                <Button variant="ghost" size="icon" className="md:hidden">
                                    <Menu size={20} />
                                </Button>
                            }
                        />
                        <SheetContent side="left" className="p-0 border-r-border w-[280px]">
                            <SheetHeader className="sr-only">
                                <SheetTitle>Navigation Menu</SheetTitle>
                            </SheetHeader>
                            <DashboardSidebar isCollapsed={false} onToggle={() => { }} />
                        </SheetContent>
                    </Sheet>

                    <div className="relative group hidden sm:block w-full">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors"
                            size={18}
                        />
                        <Input
                            placeholder="Search generations, characters, or settings..."
                            className="w-full bg-surface/30 border-border/50 pl-10 focus:bg-surface/50 transition-all focus:ring-primary/20 md:w-[300px] lg:w-[400px]"
                        />
                        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-text-muted opacity-100">
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="relative text-text-secondary hover:text-primary hover:bg-primary/5 transition-all"
                    >
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary shadow-glow ring-2 ring-background" />
                    </Button>

                    <div className="h-4 w-px bg-border/50 mx-1 hidden sm:block" />

                    <Button
                        className="hidden sm:flex gap-2 bg-primary text-background hover:bg-primary/90 font-semibold shadow-glow-sm"
                    >
                        <Plus size={18} />
                        <span>Create New</span>
                    </Button>

                    <UserNav />
                </div>
            </div>
        </header>
    )
}
