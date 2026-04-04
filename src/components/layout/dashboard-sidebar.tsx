"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { useSession, signOut } from "@/lib/auth/client"
import {
    LayoutDashboard,
    Upload,
    Sparkles,
    Image as ImageIcon,
    UserCircle,
    Settings,
    ChevronLeft,
    ChevronRight,
    Search,
    Heart,
    Zap,
    CreditCard,
    Layers,
    User,
    LogOut,
    HelpCircle,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface SidebarItem {
    name: string
    href: string
    icon: any
    badge?: string
    subMenu?: { name: string; href: string }[]
}

const sidebarItems: SidebarItem[] = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Uploads", href: "/uploads", icon: Upload },
    {
        name: "Generate",
        href: "/generate",
        icon: Sparkles,
        subMenu: [
            { name: "Single", href: "/generate/single" },
            { name: "Multi-Pose", href: "/generate/multi" },
        ]
    },
    {
        name: "Gallery",
        href: "/gallery",
        icon: ImageIcon,
        subMenu: [
            { name: "All", href: "/gallery/all" },
            { name: "Singles", href: "/gallery/singles" },
            { name: "Sets", href: "/gallery/sets" },
            { name: "Favorites", href: "/gallery/favorites" },
        ]
    },
    { name: "Characters", href: "/characters", icon: UserCircle },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
        subMenu: [
            { name: "Profile", href: "/settings/profile" },
            { name: "Billing", href: "/settings/billing" },
            { name: "Preferences", href: "/settings/preferences" },
        ]
    },
]

interface DashboardSidebarProps {
    isCollapsed: boolean
    onToggle: () => void
}

export function DashboardSidebar({ isCollapsed, onToggle }: DashboardSidebarProps) {
    const pathname = usePathname()
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    const [expandedMenus, setExpandedMenus] = React.useState<string[]>([])

    React.useEffect(() => {
        sidebarItems.forEach(item => {
            if (item.subMenu?.some(sub => pathname === sub.href)) {
                setExpandedMenus(prev => prev.includes(item.name) ? prev : [...prev, item.name])
            }
        })
    }, [pathname])

    const toggleSubMenu = (name: string) => {
        setExpandedMenus(prev =>
            prev.includes(name)
                ? prev.filter(i => i !== name)
                : [...prev, name]
        )
    }

    return (
        <motion.aside
            initial={false}
            animate={{ width: isCollapsed ? 80 : 280 }}
            className={cn(
                "relative flex h-screen flex-col border-r border-border bg-surface/50 backdrop-blur-xl text-text-primary transition-all duration-300 z-50",
                "hidden md:flex"
            )}
        >
            <div className="flex h-16 items-center justify-between px-4 border-b border-border">
                <Link href="/dashboard" className="flex items-center gap-3 px-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-glow">
                        <Zap size={18} className="text-background fill-current" />
                    </div>
                    {!isCollapsed && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xl font-bold gradient-text tracking-tighter"
                        >
                            ProductPose
                        </motion.span>
                    )}
                </Link>

                <button
                    onClick={onToggle}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary hover:bg-white/5 hover:text-text-primary transition-all duration-200"
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            {/* Credit Balance - Premium Widget */}
            {!isCollapsed && (
                <div className="px-4 py-6">
                    <div className="rounded-2xl bg-gradient-glow p-[1px]">
                        <div className="rounded-[15px] bg-background-subtle p-4 border border-white/5 overflow-hidden relative group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Zap size={40} className="text-primary fill-current" />
                            </div>
                            <div className="relative z-10">
                                <p className="text-xs font-medium text-text-muted mb-1">Available Credits</p>
                                <div className="flex items-end gap-2">
                                    <span className="text-2xl font-bold text-text-primary">
                                        {(user as any)?.credits ?? 0}
                                    </span>
                                    <Link href="/billing" className="text-[10px] text-primary hover:underline mb-1 font-semibold uppercase tracking-wider">
                                        Top Up
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto custom-scrollbar px-3 py-4 space-y-1">
                {sidebarItems.map((item) => {
                    const isActive = pathname.startsWith(item.href)
                    const isExpanded = expandedMenus.includes(item.name)
                    const hasSubMenu = item.subMenu && item.subMenu.length > 0

                    return (
                        <div key={item.name} className="space-y-1">
                            {isCollapsed && hasSubMenu ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <button
                                                className={cn(
                                                    "group flex items-center justify-center rounded-xl p-2.5 text-sm font-medium transition-all duration-200 cursor-pointer",
                                                    isActive
                                                        ? "bg-primary/10 text-primary shadow-[inset_0_0_20px_rgba(41,230,51,0.05)]"
                                                        : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                                                )}
                                            >
                                                <item.icon
                                                    className={cn(
                                                        "shrink-0 transition-all duration-300 group-hover:scale-110",
                                                        isActive ? "text-primary" : "group-hover:text-primary"
                                                    )}
                                                    size={20}
                                                />
                                            </button>
                                        }
                                    />
                                    <DropdownMenuContent side="right" align="start" className="ml-2 w-48 glass-strong border-border/50">
                                        <DropdownMenuGroup>
                                            <DropdownMenuLabel className="text-text-muted px-2 py-1.5 text-xs font-bold uppercase tracking-wider">
                                                {item.name}
                                            </DropdownMenuLabel>
                                        </DropdownMenuGroup>
                                        <DropdownMenuSeparator className="bg-border/50" />
                                        {item.subMenu?.map((sub) => (
                                            <DropdownMenuItem
                                                key={sub.href}
                                                render={
                                                    <Link
                                                        href={sub.href}
                                                        className={cn(
                                                            "w-full rounded-md px-2 py-1.5 text-sm transition-colors",
                                                            pathname === sub.href
                                                                ? "text-primary bg-primary/10"
                                                                : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                                                        )}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                }
                                            />
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <button
                                    onClick={() => hasSubMenu ? toggleSubMenu(item.name) : null}
                                    className="w-full"
                                >
                                    {hasSubMenu ? (
                                        <div
                                            className={cn(
                                                "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                                isActive
                                                    ? "bg-primary/10 text-primary"
                                                    : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                                            )}
                                        >
                                            <item.icon
                                                className={cn(
                                                    "shrink-0 transition-all duration-300 group-hover:scale-110",
                                                    isActive ? "text-primary" : "group-hover:text-primary",
                                                    isCollapsed ? "mx-auto" : "mr-3"
                                                )}
                                                size={20}
                                            />
                                            {!isCollapsed && (
                                                <>
                                                    <span className="flex-1 text-left">{item.name}</span>
                                                    <ChevronRight
                                                        size={16}
                                                        className={cn(
                                                            "transition-transform duration-200 opacity-50",
                                                            isExpanded && "rotate-90"
                                                        )}
                                                    />
                                                </>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                                isActive
                                                    ? "bg-primary/10 text-primary shadow-[inset_0_0_20px_rgba(41,230,51,0.05)]"
                                                    : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                                            )}
                                        >
                                            <item.icon
                                                className={cn(
                                                    "shrink-0 transition-all duration-300 group-hover:scale-110",
                                                    isActive ? "text-primary" : "group-hover:text-primary",
                                                    isCollapsed ? "mx-auto" : "mr-3"
                                                )}
                                                size={20}
                                            />
                                            {!isCollapsed && <span className="flex-1 text-left">{item.name}</span>}
                                            {isActive && !isCollapsed && (
                                                <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />
                                            )}
                                        </Link>
                                    )}
                                </button>
                            )}

                            {/* Submenu */}
                            <AnimatePresence>
                                {!isCollapsed && hasSubMenu && isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden pl-10 space-y-1"
                                    >
                                        {item.subMenu?.map((sub) => (
                                            <Link
                                                key={sub.href}
                                                href={sub.href}
                                                className={cn(
                                                    "block rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                                                    pathname === sub.href
                                                        ? "text-primary bg-primary/5"
                                                        : "text-text-muted hover:text-text-primary hover:bg-white/5"
                                                )}
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )
                })}
            </nav>

            {/* Bottom Section - User Info & Collapse */}
            <div className="mt-auto p-4 border-t border-border space-y-2">
                {user && (
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <button className={cn(
                                    "flex items-center gap-3 rounded-xl transition-all duration-200 cursor-pointer hover:bg-white/5",
                                    isCollapsed ? "justify-center p-2" : "px-2 py-3 bg-surface/30 border border-white/5"
                                )}>
                                    <Avatar className={cn(
                                        "border border-primary/20",
                                        isCollapsed ? "h-8 w-8" : "h-9 w-9"
                                    )}>
                                        <AvatarImage src={user.image ?? ""} />
                                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                            {user.name?.charAt(0) ?? "U"}
                                        </AvatarFallback>
                                    </Avatar>
                                    {!isCollapsed && (
                                        <div className="flex-1 min-w-0 text-left">
                                            <p className="text-sm font-bold text-text-primary truncate">
                                                {user.name}
                                            </p>
                                            <p className="text-[10px] text-text-muted truncate">
                                                {user.email}
                                            </p>
                                        </div>
                                    )}
                                </button>
                            }
                        />
                        <DropdownMenuContent
                            side="right"
                            align="end"
                            sideOffset={12}
                            className="w-64 glass-strong p-2 border-border/50 shadow-2xl ml-2"
                        >
                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1 p-2">
                                        <p className="text-sm font-bold leading-none text-text-primary">{user.name}</p>
                                        <p className="text-xs leading-none text-text-muted">{user.email}</p>
                                    </div>
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator className="bg-border/50" />

                            <DropdownMenuGroup>
                                <DropdownMenuItem render={<Link href="/settings/profile" className="flex w-full items-center gap-2">
                                    <User size={16} />
                                    <span>Profile</span>
                                    <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
                                </Link>} />
                                <DropdownMenuItem render={<Link href="/settings/billing" className="flex w-full items-center gap-2">
                                    <CreditCard size={16} />
                                    <span>Billing</span>
                                    <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                </Link>} />
                                <DropdownMenuItem render={<Link href="/settings/preferences" className="flex w-full items-center gap-2">
                                    <Settings size={16} />
                                    <span>Settings</span>
                                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                                </Link>} />
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator className="bg-border/50" />

                            <DropdownMenuItem
                                className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                                onClick={async () => {
                                    await signOut({
                                        fetchOptions: {
                                            onSuccess: () => {
                                                router.push("/login")
                                            }
                                        }
                                    })
                                }}
                            >
                                <LogOut size={16} className="mr-2" />
                                <span>Log out</span>
                                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}

            </div>
        </motion.aside>
    )
}
