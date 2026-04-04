// src/components/auth/login-form.tsx

"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/lib/validations/auth"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { GradientCard } from "@/components/ui/gradient-card"
import { OAuthButtons } from "./oauth-buttons"
import { z } from "zod"
import Link from "next/link"
import { Loader2 } from "lucide-react"

type LoginFormValues = z.infer<typeof loginSchema>

export function LoginForm() {
    const { login, isLoggingIn, loginError } = useAuth()

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit = (data: LoginFormValues) => {
        login(data)
    }

    return (
        <div className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden rounded-2xl bg-white shadow-2xl border border-white/10">
            {/* Left side - Form */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white text-slate-900">
                <div className="space-y-6">
                    <div className="space-y-2 text-center md:text-left">
                        <h1 className="text-3xl font-extrabold tracking-tight">Welcome Back</h1>
                        <p className="text-slate-500 font-medium">Sign in to your account</p>
                    </div>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-slate-700 font-bold">Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter your email"
                                                {...field}
                                                className="!bg-white dark:!bg-white border-slate-200 text-slate-900 focus:border-primary-500 focus:ring-primary-500/10 transition-all h-11"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-slate-700 font-bold">Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder="Enter your password"
                                                {...field}
                                                className="!bg-white dark:!bg-white border-slate-200 text-slate-900 focus:border-primary-500 focus:ring-primary-500/10 transition-all h-11"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {loginError && (
                                <p className="text-sm font-medium text-destructive text-center">
                                    {loginError instanceof Error ? loginError.message : "An error occurred"}
                                </p>
                            )}

                            <Button
                                type="submit"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-6 transition-all duration-300 shadow-md"
                                disabled={isLoggingIn}
                            >
                                {isLoggingIn ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    "Sign In"
                                )}
                            </Button>
                        </form>
                    </Form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-slate-400 font-medium tracking-wider">Or continue with</span>
                        </div>
                    </div>

                    <OAuthButtons />

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-primary-600 hover:text-primary-700 font-bold underline underline-offset-4 transition-colors">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right side - Brand Panel */}
            <div className="hidden md:flex w-1/2 bg-primary-900 flex-col items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-black/40 pointer-events-none" />
                <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-primary-500 flex items-center justify-center shadow-[0_0_40px_rgba(41,230,51,0.4)] animate-pulse-glow">
                        <svg viewBox="0 0 100 100" className="w-12 h-12 text-white">
                            <path
                                d="M50 10 C 25 10, 10 30, 20 50 C 15 70, 35 90, 50 80 C 65 90, 85 70, 80 50 C 90 30, 75 10, 50 10 Z"
                                fill="currentColor"
                                className="animate-rotate"
                                fillOpacity="0.8"
                            />
                            <path
                                d="M50 30 C 40 30, 35 40, 40 50 C 35 60, 45 70, 50 65 C 55 70, 65 60, 60 50 C 65 40, 60 30, 50 30 Z"
                                fill="white"
                            />
                        </svg>
                    </div>
                    <span className="text-4xl font-black text-white tracking-tighter drop-shadow-lg">
                        ProductPose
                    </span>
                </div>

                <div className="absolute bottom-8 left-0 right-0 text-center">
                    <p className="text-white/40 text-xs px-8">By clicking continue, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.</p>
                </div>
            </div>
        </div>
    )
}
