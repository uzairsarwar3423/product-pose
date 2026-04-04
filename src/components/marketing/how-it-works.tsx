"use client";

import { motion } from "framer-motion";
import { LucideUpload, LucideLayout, LucideZap } from "lucide-react";
import { useRef } from "react";

const steps = [
    {
        title: "Upload Product",
        description: "Simply upload a high-quality photo of your product from any angle. Our AI will handle the rest.",
        icon: LucideUpload,
        color: "from-primary/20 via-primary/10 to-transparent",
        illustration: "/step-1-illustration.svg", // Placeholder, will use stylized icons/shapes
    },
    {
        title: "Choose Poses",
        description: "Browse hundreds of professionally designed pose templates or describe your own custom scene.",
        icon: LucideLayout,
        color: "from-secondary/20 via-secondary/10 to-transparent",
        illustration: "/step-2-illustration.svg",
    },
    {
        title: "Generate Images",
        description: "Watch as our AI generates stunning, high-resolution lifestyle photos in less than 30 seconds.",
        icon: LucideZap,
        color: "from-accent/20 via-accent/10 to-transparent",
        illustration: "/step-3-illustration.svg",
    },
];

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="py-24 relative overflow-hidden bg-surface/10">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black tracking-tight"
                    >
                        How It <span className="gradient-text">Works</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-text-secondary font-medium"
                    >
                        Create professional product photos in three simple steps.
                    </motion.p>
                </div>

                <div className="relative mt-20">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[120px] left-[15%] right-[15%] h-0.5 bg-white/5 overflow-hidden">
                        <motion.div
                            initial={{ x: "-100%" }}
                            whileInView={{ x: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                            className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                        />
                    </div>

                    <div className="grid md:grid-cols-3 gap-16 relative">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="relative group flex flex-col items-center text-center"
                            >
                                {/* Step Illustration Placeholder */}
                                <div className="w-full aspect-square mb-12 relative flex items-center justify-center">
                                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    {/* Stylized Animation Placeholder */}
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="w-48 h-48 rounded-3xl glass-strong border-white/10 flex items-center justify-center shadow-glow-sm"
                                    >
                                        <step.icon size={64} className="text-primary group-hover:scale-110 transition-transform duration-500" />
                                    </motion.div>
                                </div>

                                {/* Step Content */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background font-black text-lg shadow-glow-sm">
                                            {i + 1}
                                        </div>
                                        <h3 className="text-2xl font-bold tracking-tight">{step.title}</h3>
                                    </div>
                                    <p className="text-text-secondary leading-relaxed font-medium">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
