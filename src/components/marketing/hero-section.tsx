"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { LucideArrowRight, LucidePlay, LucideZap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { GlowBadge } from "@/components/ui/glow-badge";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth/client";

export function HeroSection() {
    const router = useRouter();
    const { data: session } = useSession();
    const containerRef = useRef<HTMLDivElement>(null);

    const handleStartCreating = () => {
        if (session) {
            router.push("/dashboard");
        } else {
            router.push("/login");
        }
    };
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-20 overflow-hidden"
        >
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-1/4 -right-24 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-[100px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8 max-w-5xl mx-auto"
                >
                    <div className="inline-flex items-center">
                        <GlowBadge className="px-4 py-1.5 text-sm">
                            <LucideZap size={14} className="mr-2 text-primary" />
                            Trusted by 500+ Top E-commerce Brands
                        </GlowBadge>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95] text-balance">
                        Next-Gen <br />
                        <span className="gradient-text drop-shadow-[0_0_30px_rgba(41,230,51,0.3)]">
                            AI Product Photography
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto leading-relaxed font-medium">
                        Skip the expensive studio. Generate high-end, commercial-grade product
                        photos in any lifestyle setting instantly with ProductPose AI.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                        <ShimmerButton
                            onClick={handleStartCreating}
                            size="lg"
                            className="h-16 px-10 text-lg font-bold group"
                        >
                            Start Creating Now
                            <LucideArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </ShimmerButton>
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-16 px-10 text-lg font-semibold border-white/10 hover:bg-white/5 backdrop-blur-md"
                        >
                            <LucidePlay size={18} className="mr-2 fill-primary text-primary" />
                            Watch Demo
                        </Button>
                    </div>

                    {/* Stats Counter */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5">
                        {[
                            { label: "Generations", value: "1M+" },
                            { label: "Cost Saved", value: "90%" },
                            { label: "Success Rate", value: "99.9%" },
                            { label: "Time Saved", value: "24h+" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                                className="space-y-1"
                            >
                                <div className="text-3xl font-black gradient-text">{stat.value}</div>
                                <div className="text-sm font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Mockup Preview Area */}
                <motion.div
                    style={{ y, opacity }}
                    className="mt-24 relative max-w-6xl mx-auto"
                >
                    <div className="relative rounded-3xl overflow-hidden glass p-4 shadow-2xl shadow-primary/10">
                        <div className="relative aspect-video rounded-2xl bg-surface/50 border border-white/10 overflow-hidden group">
                            {/* This would be an image, using a placeholder gradient for now */}
                            <div className="absolute inset-0 bg-gradient-to-br from-surface to-background flex items-center justify-center">
                                <div className="text-text-muted/20 font-black text-9xl select-none">PRODUCT POSE</div>
                            </div>

                            {/* Dynamic elements floating over the mockup */}
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                    rotate: [0, 5, 0]
                                }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 right-10 p-4 glass-strong rounded-2xl border-primary/20 shadow-glow"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                                        <LucideZap size={16} className="text-primary" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-xs font-bold text-text-muted uppercase tracking-tighter">AI Enhancer</div>
                                        <div className="text-sm font-black text-primary">Rendering...</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Explore Features</div>
                        <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
                    </motion.div>
                </motion.div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute top-[20%] left-[5%] w-24 h-24 border border-primary/10 rounded-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, -40, 0],
                        y: [0, 60, 0],
                        rotate: [0, -15, 0]
                    }}
                    transition={{ duration: 18, repeat: Infinity }}
                    className="absolute bottom-[20%] right-[10%] w-32 h-32 border border-secondary/10 rounded-full"
                />
            </div>
        </section>
    );
}
