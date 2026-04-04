"use client"

import * as React from "react"
import {
    User,
    Settings,
    CreditCard,
    HelpCircle,
    LogOut,
    Check,
    Zap,
    ExternalLink
} from "lucide-react"
import { useSession, signOut } from "@/lib/auth/client"
import { useRouter } from "next/navigation"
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
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export function UserNav() {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    if (!user) return null

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="ghost" className="relative h-10 w-10 rounded-xl p-0 ring-offset-background transition-all hover:ring-2 hover:ring-primary/50 focus-visible:ring-2 focus-visible:ring-primary">
                        <Avatar className="h-10 w-10 rounded-xl border border-border">
                            <AvatarImage src={user.image ?? ""} alt={user.name ?? ""} />
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                {user.name?.charAt(0) ?? "U"}
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                }
            />
            <DropdownMenuContent className="w-64 glass-strong p-2 border-border/50 shadow-2xl" align="end">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1 p-2">
                            <p className="text-sm font-bold leading-none text-text-primary">{user.name}</p>
                            <p className="text-xs leading-none text-text-muted">{user.email}</p>
                        </div>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>

                {/* Credit Balance Quick View */}
                <div className="mx-2 my-2 rounded-lg bg-primary/10 p-3 flex items-center justify-between border border-primary/20">
                    <div className="flex items-center gap-2">
                        <Zap size={14} className="text-primary fill-current" />
                        <span className="text-xs font-semibold text-primary">Credits Left</span>
                    </div>
                    <span className="text-sm font-bold text-text-primary">{(user as any)?.credits ?? 0}</span>
                </div>

                <DropdownMenuSeparator className="bg-border/50" />

                <DropdownMenuGroup>
                    <Link href="/settings/profile">
                        <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-primary/10 focus:text-primary">
                            <User className="mr-2 h-4 w-4" />
                            <span>Account Settings</span>
                            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>
                    </Link>
                    <Link href="/settings/billing">
                        <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-primary/10 focus:text-primary">
                            <CreditCard className="mr-2 h-4 w-4" />
                            <span>Billing & Plans</span>
                            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                        </DropdownMenuItem>
                    </Link>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-border/50" />

                <DropdownMenuGroup>
                    <Link href="/support">
                        <DropdownMenuItem className="cursor-pointer rounded-lg focus:bg-primary/10 focus:text-primary">
                            <HelpCircle className="mr-2 h-4 w-4" />
                            <span>Help & Support</span>
                        </DropdownMenuItem>
                    </Link>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-border/50" />

                <DropdownMenuItem
                    className="cursor-pointer rounded-lg text-error hover:bg-error/10 focus:bg-error/10 focus:text-error transition-colors"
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
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                    <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
