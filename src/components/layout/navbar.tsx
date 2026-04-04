"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Menu, X, User, Settings, LogOut } from "lucide-react"

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const pathname = usePathname()

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    if (pathname?.startsWith("/dashboard")) return null

    return (
        <nav
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300",
                isScrolled
                    ? "glass h-16 border-b border-white/10"
                    : "bg-transparent h-20"
            )}
        >
            <div className="container mx-auto flex h-full items-center justify-between px-4 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-[var(--background-image-gradient-primary)] shadow-glow" />
                    <span className="gradient-text text-xl font-extrabold tracking-tighter sm:text-2xl">
                        ProductPose
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link
                        href="/gallery"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-primary",
                            pathname === "/gallery" ? "text-primary" : "text-text-secondary"
                        )}
                    >
                        Gallery
                    </Link>
                    <Link
                        href="/pricing"
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-primary",
                            pathname === "/pricing" ? "text-primary" : "text-text-secondary"
                        )}
                    >
                        Pricing
                    </Link>

                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                                    <Avatar className="h-10 w-10 border border-white/10">
                                        <AvatarImage src="" alt="User" />
                                        <AvatarFallback className="bg-surface text-primary">UP</AvatarFallback>
                                    </Avatar>
                                </Button>
                            }
                        />
                        <DropdownMenuContent className="w-56 glass border-white/10" align="end">
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">Uzair</p>
                                    <p className="text-xs leading-none text-text-secondary">
                                        uzair@example.com
                                    </p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuItem className="focus:bg-primary/20 cursor-pointer">
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="focus:bg-primary/20 cursor-pointer">
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuItem className="focus:bg-error/20 text-error cursor-pointer">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-text-primary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass border-t border-white/10 animate-fade-in">
                    <div className="container mx-auto flex flex-col gap-4 p-6">
                        <Link
                            href="/gallery"
                            className="text-lg font-medium text-text-primary"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Gallery
                        </Link>
                        <Link
                            href="/pricing"
                            className="text-lg font-medium text-text-primary"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Pricing
                        </Link>
                        <DropdownMenuSeparator className="bg-white/10" />
                        <div className="flex items-center gap-4 py-2">
                            <Avatar className="h-12 w-12 border border-white/10">
                                <AvatarFallback className="bg-surface text-primary text-xl">UP</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <span className="font-semibold">Uzair</span>
                                <span className="text-sm text-text-secondary">uzair@example.com</span>
                            </div>
                        </div>
                        <Button variant="destructive" className="w-full justify-start mt-2">
                            <LogOut className="mr-2 h-4 w-4" />
                            Log out
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    )
}
