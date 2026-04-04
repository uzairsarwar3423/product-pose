"use client";

import { motion, Variants } from "framer-motion";
import {
    LucideLayers,
    LucideUserCheck,
    LucideZap,
    LucideTimer,
    LucideScissors,
    LucideAward
} from "lucide-react";
import { GradientCard } from "@/components/ui/gradient-card";

const features = [
    {
        icon: LucideLayers,
        title: "Multi-Pose Generation",
        description: "Generate dozens of unique poses for your product from a single upload. Perfect for catalog variety.",
        gradient: "from-primary/20 to-secondary/20",
    },
    {
        icon: LucideUserCheck,
        title: "Character Consistency",
        description: "Maintain the same model's features across multiple shots using our advanced identity preservation AI.",
        gradient: "from-secondary/20 to-accent/20",
    },
    {
        icon: LucideZap,
        title: "AI-Powered (FLUX + InstantID)",
        description: "Built on state-of-the-art models like FLUX.1 and InstantID for unparalleled realism and detail.",
        gradient: "from-accent/20 to-primary/20",
    },
    {
        icon: LucideTimer,
        title: "Instant Results",
        description: "Get high-resolution, commercial-ready photos in under 30 seconds. No more waiting for shoot days.",
        gradient: "from-primary/20 to-accent/20",
    },
    {
        icon: LucideScissors,
        title: "Background Removal",
        description: "Automatically extract your product with pixel-perfect precision and place it in any custom environment.",
        gradient: "from-secondary/20 to-primary/20",
    },
    {
        icon: LucideAward,
        title: "Professional Quality",
        description: "Lighting, shadows, and reflections are mathematically calculated to match the scene perfectly.",
        gradient: "from-accent/20 to-secondary/20",
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
};

export function FeaturesGrid() {
    return (
        <section className="py-24 relative overflow-hidden" id="features">
            {/* Subtle Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid opacity-20 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black tracking-tight"
                    >
                        Supercharge Your <br />
                        <span className="gradient-text">Visual Content</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-text-secondary font-medium"
                    >
                        Everything you need to create world-class product photography
                        without the world-class budget.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((feature, i) => (
                        <motion.div key={i} variants={itemVariants}>
                            <GradientCard className="group p-8 h-full space-y-6 glass-light hover:glass-strong transition-all duration-500 hover:shadow-glow-sm hover:-translate-y-1">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${feature.gradient} border border-white/10 group-hover:shadow-glow-sm transition-all duration-500`}>
                                    <feature.icon size={28} className="text-primary group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold tracking-tight">{feature.title}</h3>
                                    <p className="text-text-secondary leading-relaxed font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                                        {feature.description}
                                    </p>
                                </div>
                            </GradientCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
