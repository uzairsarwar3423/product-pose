"use client";

import { motion } from "framer-motion";
import { LucideArrowRight, LucideCheckCircle2, LucideUsers } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth/client";

export function CTASection() {
    const router = useRouter();
    const { data: session } = useSession();

    const handleStartCreating = () => {
        if (session) {
            router.push("/dashboard");
        } else {
            router.push("/login");
        }
    };
    return (
        <section className="py-24 relative overflow-hidden bg-primary/5">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto glass-strong p-12 md:p-20 rounded-[3rem] border-primary/20 text-center space-y-10 shadow-glow">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-4xl md:text-7xl font-black tracking-tight leading-tight">
                            Ready to <span className="gradient-text">Transform</span> <br />
                            Your Product Photography?
                        </h2>
                        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto font-medium">
                            Join thousands of brands using ProductPose to create stunning,
                            high-converting visuals in seconds.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <ShimmerButton
                            onClick={handleStartCreating}
                            size="lg"
                            className="h-16 px-12 text-xl font-black group"
                        >
                            Get Started for Free
                            <LucideArrowRight size={22} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </ShimmerButton>
                        <Button
                            onClick={handleStartCreating}
                            variant="outline"
                            size="lg"
                            className="h-16 px-12 text-xl font-bold border-white/10 hover:bg-white/5"
                        >
                            View Enterprise Plans
                        </Button>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap items-center justify-center gap-8 pt-10 border-t border-white/5"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-surface-hover flex items-center justify-center text-xs font-bold text-text-muted">
                                        U{i}
                                    </div>
                                ))}
                            </div>
                            <div className="text-left">
                                <div className="text-sm font-black text-text-primary">5,000+ Users</div>
                                <div className="text-xs font-bold text-text-muted uppercase tracking-widest leading-none">Trust ProductPose</div>
                            </div>
                        </div>

                        <div className="h-8 w-px bg-white/10 hidden md:block" />

                        <div className="flex items-center gap-3 text-text-secondary font-bold">
                            <LucideCheckCircle2 size={24} className="text-primary" />
                            <span>No Credit Card Required</span>
                        </div>

                        <div className="h-8 w-px bg-white/10 hidden md:block" />

                        <div className="flex items-center gap-3 text-text-secondary font-bold">
                            <LucideUsers size={24} className="text-secondary" />
                            <span>Join Our Community</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export function PricingPlaceholder() {
    return (
        <section className="py-24 relative overflow-hidden bg-surface/30" id="pricing">
            <div className="container mx-auto px-6 text-center space-y-12">
                <div className="space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight">Flexible <span className="gradient-text">Pricing</span></h2>
                    <p className="text-xl text-text-secondary font-medium">Coming soon on Day 23.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 opacity-50 pointer-events-none grayscale">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="glass p-10 rounded-3xl border-white/5 space-y-6">
                            <div className="h-4 w-24 bg-white/10 rounded" />
                            <div className="h-10 w-32 bg-white/20 rounded" />
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-white/5 rounded" />
                                <div className="h-4 w-full bg-white/5 rounded" />
                                <div className="h-4 w-2/3 bg-white/5 rounded" />
                            </div>
                            <div className="h-14 w-full bg-white/10 rounded-2xl mt-8" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
