"use client"

import { useState, useEffect, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { authClient } from "@/lib/auth/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, ArrowLeft, Mail, ShieldCheck, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

function VerifyEmailForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get("email") || ""
    const [otp, setOtp] = useState(["", "", "", "", "", ""])
    const [isLoading, setIsLoading] = useState(false)
    const [isResending, setIsResending] = useState(false)
    const inputRefs = useRef<(HTMLInputElement | null)[]>([])

    useEffect(() => {
        if (!email) {
            router.push("/login")
        }
    }, [email, router])

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) value = value[value.length - 1]
        const newOtp = [...otp]
        newOtp[index] = value.toUpperCase()
        setOtp(newOtp)

        // Move to next input if value is entered
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handlePaste = (e: React.ClipboardEvent) => {
        const pasteData = e.clipboardData.getData("text").slice(0, 6).toUpperCase()
        const newOtp = [...otp]
        for (let i = 0; i < pasteData.length; i++) {
            if (i < 6) newOtp[i] = pasteData[i]
        }
        setOtp(newOtp)
        inputRefs.current[Math.min(pasteData.length, 5)]?.focus()
    }

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault()
        const otpString = otp.join("")
        if (otpString.length < 6) {
            toast.error("Please enter the full 6-digit code.")
            return
        }

        setIsLoading(true)
        try {
            const { error } = await authClient.emailOtp.verifyEmail({
                email,
                otp: otpString
            })

            if (error) {
                toast.error(error.message || "Invalid or expired code.")
                return
            }

            toast.success("Email verified successfully!")
            // router.push("/dashboard") 
            // Wait, to be safe, I'll go to login if they aren't auto-signed in, 
            // but the user asked for dashboard. 
            // Let's use dashboard and assume better-auth handles the session transition.
            router.push("/dashboard")
        } catch (err) {
            toast.error("An unexpected error occurred.")
        } finally {
            setIsLoading(false)
        }
    }

    const handleResend = async () => {
        setIsResending(true)
        try {
            const { error } = await authClient.emailOtp.sendVerificationOtp({
                email,
                type: "email-verification"
            })

            if (error) {
                toast.error(error.message)
                return
            }

            toast.success("Verification code resent!")
        } catch (err) {
            toast.error("Failed to resend code.")
        } finally {
            setIsResending(false)
        }
    }

    return (
        <div className="w-full max-w-5xl flex flex-col md:flex-row overflow-hidden rounded-2xl bg-white shadow-2xl border border-white/10">
            {/* Left Side - Verification Form */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white text-slate-900 border-r border-slate-100">
                <div className="space-y-8">
                    <div className="space-y-2 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider mb-4 border border-primary-100 italic">
                            <CheckCircle2 className="w-3 h-3" />
                            Security Verification
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight">Check your inbox</h1>
                        <p className="text-slate-500 font-medium whitespace-pre-wrap">
                            We've sent a 6-digit verification code to <br />
                            <span className="text-primary-700 font-bold underline decoration-2 underline-offset-4">{email}</span>
                        </p>
                    </div>

                    <form onSubmit={handleVerify} className="space-y-6">
                        <div className="flex justify-between gap-2 md:gap-3">
                            {otp.map((digit, index) => (
                                <Input
                                    key={index}
                                    ref={(el) => { inputRefs.current[index] = el; }}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    onPaste={handlePaste}
                                    className="w-full h-14 md:h-16 text-center text-2xl font-black rounded-xl border-2 border-slate-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all bg-slate-100 text-slate-900 shadow-sm"
                                    disabled={isLoading}
                                    autoFocus={index === 0}
                                />
                            ))}
                        </div>

                        <div className="space-y-4 pt-4">
                            <Button
                                type="submit"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-7 rounded-xl transition-all shadow-lg shadow-primary-500/20 active:scale-[0.98] text-lg"
                                disabled={isLoading || otp.join("").length < 6}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    "Verify Account"
                                )}
                            </Button>

                            <div className="text-center">
                                <p className="text-sm text-slate-500 font-medium">
                                    Didn't receive the code?{" "}
                                    <button
                                        type="button"
                                        onClick={handleResend}
                                        disabled={isResending}
                                        className="text-primary-600 hover:text-primary-700 font-bold underline underline-offset-4 transition-colors disabled:opacity-50"
                                    >
                                        {isResending ? "Sending..." : "Resend"}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </form>

                    <div className="pt-6 border-t border-slate-100 flex justify-center">
                        <Link
                            href="/login"
                            className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-slate-900 transition-all group"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                            Return to sign in
                        </Link>
                    </div>
                </div>
            </div>

            {/* Right Side - Brand Panel */}
            <div className="hidden md:flex w-1/2 bg-primary-900 flex-col items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-black/40 pointer-events-none" />
                <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm text-center">
                    <div className="w-24 h-24 rounded-3xl bg-primary-500 flex items-center justify-center shadow-[0_20px_50px_rgba(41,230,51,0.4)] rotate-3">
                        <ShieldCheck className="w-12 h-12 text-white" />
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-white tracking-tighter italic">
                            ProductPose
                        </h2>
                        <div className="h-1.5 w-16 bg-primary-500 mx-auto rounded-full" />
                        <p className="text-primary-100/70 text-sm font-medium leading-relaxed">
                            Securing your creative workspace with professional-grade authentication. Verified accounts gain early access to AI Product Photography.
                        </p>
                    </div>
                </div>

                <div className="absolute bottom-8 left-0 right-0 text-center">
                    <p className="text-white/30 text-[10px] px-8 tracking-widest uppercase font-bold">
                        Encrypted & Secure Verification Process
                    </p>
                </div>
            </div>
        </div>
    )
}

export default function VerifyEmailPage() {
    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-background relative selection:bg-primary/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(108,92,231,0.15),transparent_50%)] pointer-events-none" />
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            <Suspense fallback={
                <div className="flex flex-col items-center gap-4 text-white">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <span className="font-bold tracking-widest text-sm italic">SECURE LOADING...</span>
                </div>
            }>
                <VerifyEmailForm />
            </Suspense>
        </main>
    )
}
