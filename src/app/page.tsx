import Image from "next/image";
import { LucideCheck, LucideZap, LucideShield, LucideArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text-primary selection:bg-primary/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-32">
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-glow opacity-50 pointer-events-none" />

        <main className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary-light text-xs font-medium animate-pulse-glow">
              <LucideZap size={14} />
              <span>Next Generation Product Staging</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Transform Your Products with <br />
              <span className="gradient-text">AI-Powered Pose</span>
            </h1>

            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              ProductPose uses advanced AI to generate stunning, professional-grade lifestyle
              photography for your products in seconds. No studio required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button className="btn-glow px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-2 group">
                Start Free Trial
                <LucideArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-xl border border-border hover:border-primary/50 hover:bg-surface/50 transition-all font-semibold">
                View Gallery
              </button>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-32 animate-slide-up">
            {[
              { icon: LucideZap, title: "Instant Generation", desc: "High-resolution product scenes in under 30 seconds." },
              { icon: LucideShield, title: "Brand Consistency", desc: "Maintain your visual identity across all platforms seamlessly." },
              { icon: LucideCheck, title: "Commercial Ready", desc: "Fully licensed for use in ads, social media, and marketplaces." }
            ].map((feature, i) => (
              <div key={i} className="card-hover p-8 rounded-2xl glass space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary-light">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Decorative Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary" />
            ProductPose
          </div>
          <p className="text-text-muted text-sm">
            © 2024 ProductPose AI. All rights reserved. Built with Next.js 15+ & Tailwind v4.
          </p>
        </div>
      </footer>
    </div>
  );
}
