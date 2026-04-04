"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LucideMousePointer2, LucideSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const categories = ["All", "Clothing", "Shoes", "Accessories"];

const samples = [
    { id: 1, category: "Clothing", title: "Streetwear T-Shirt", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
    { id: 2, category: "Shoes", title: "Running Sneakers", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
    { id: 3, category: "Accessories", title: "Luxury Watch", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
    { id: 4, category: "Clothing", title: "Hoodie Lifestyle", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
    { id: 5, category: "Shoes", title: "Casual Loafers", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
    { id: 6, category: "Accessories", title: "Leather Handbag", before: "/placeholder-before.jpg", after: "/placeholder-after.jpg" },
];

export function ExampleGallery() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredSamples = samples.filter(
        (s) => activeCategory === "All" || s.category === activeCategory
    );

    return (
        <section className="py-24 relative overflow-hidden" id="gallery">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="max-w-2xl space-y-4 text-left">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-black tracking-tight"
                        >
                            Stunning <span className="gradient-text">Results</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-text-secondary font-medium"
                        >
                            See how ProductPose transforms simple product shots into professional marketing assets.
                        </motion.p>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <Button
                                key={cat}
                                variant={activeCategory === cat ? "default" : "outline"}
                                className={`rounded-full transition-all duration-300 ${activeCategory === cat ? "shadow-glow-sm" : "hover:bg-white/5"}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Masonry Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredSamples.map((sample) => (
                            <motion.div
                                key={sample.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="relative group aspect-[4/5] rounded-3xl overflow-hidden glass border-white/10"
                            >
                                {/* Image Placeholder with Before/After Mockup */}
                                <div className="absolute inset-0 bg-gradient-to-br from-surface to-background flex items-center justify-center p-8 overflow-hidden">
                                    <div className="text-text-muted/10 font-bold text-center select-none">
                                        {sample.title}
                                    </div>

                                    {/* Before/After Overlay (Simplified) */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <BeforeAfterSlider />
                                    </div>
                                </div>

                                {/* Overlays */}
                                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="text-xs font-black text-primary uppercase tracking-widest">{sample.category}</div>
                                            <div className="text-lg font-bold">{sample.title}</div>
                                        </div>
                                        <Dialog>
                                            <DialogTrigger
                                                render={
                                                    <Button size="icon" variant="secondary" className="rounded-full shadow-glow-sm">
                                                        <LucideSearch size={18} />
                                                    </Button>
                                                }
                                            />
                                            <DialogContent className="max-w-4xl bg-background/95 backdrop-blur-xl border-white/10">
                                                <div className="aspect-[4/3] rounded-2xl bg-surface/50 flex items-center justify-center relative overflow-hidden">
                                                    <div className="text-text-muted/20 font-black text-4xl">HIGH RES PREVIEW</div>
                                                    <BeforeAfterSlider />
                                                </div>
                                                <div className="flex justify-between items-center mt-4">
                                                    <h3 className="text-2xl font-black">{sample.title}</h3>
                                                    <Button className="rounded-full px-8">Try This Pose</Button>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}

function BeforeAfterSlider() {
    const [sliderPos, setSliderPos] = useState(50);

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const position = ((x - rect.left) / rect.width) * 100;
        setSliderPos(Math.min(Math.max(position, 0), 100));
    };

    return (
        <div
            className="absolute inset-0 cursor-ew-resize select-none"
            onMouseMove={handleMouseMove}
            onTouchMove={handleMouseMove}
        >
            {/* "After" Image (Right Side) */}
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="text-text-primary/50 font-black text-6xl">AFTER</div>
            </div>

            {/* "Before" Image (Left Side) */}
            <div
                className="absolute inset-0 bg-surface flex items-center justify-center overflow-hidden border-r-2 border-primary shadow-[10px_0_20px_rgba(0,0,0,0.5)] z-10"
                style={{ width: `${sliderPos}%` }}
            >
                <div className="text-text-muted/30 font-black text-6xl">BEFORE</div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-primary z-20 pointer-events-none"
                style={{ left: `calc(${sliderPos}% - 0.5px)` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-background shadow-glow">
                    <LucideMousePointer2 size={16} />
                </div>
            </div>
        </div>
    );
}
