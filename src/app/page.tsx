import { HeroSection } from "@/components/marketing/hero-section";
import { FeaturesGrid } from "@/components/marketing/features-grid";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { ExampleGallery } from "@/components/marketing/example-gallery";
import { CTASection, PricingPlaceholder } from "@/components/marketing/cta-section";

export default function Home() {
  return (
    <main className="flex-1 bg-background text-text-primary selection:bg-primary/30 scroll-smooth">
      {/* Premium Hero Section */}
      <HeroSection />

      {/* Main Features Grid */}
      <FeaturesGrid />

      {/* How it Works Walkthrough */}
      <HowItWorks />

      {/* Example Gallery with Before/After */}
      <ExampleGallery />

      {/* Pricing Section (Placeholder) */}
      <PricingPlaceholder />

      {/* Final Call to Action */}
      <CTASection />

      {/* Premium Footer */}
      <footer className="border-t border-white/5 py-24 bg-surface/30 backdrop-blur-sm relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3 font-black text-3xl tracking-tighter">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-glow flex items-center justify-center">
                  <div className="w-6 h-6 rounded-lg bg-background/20" />
                </div>
                <span className="gradient-text">ProductPose</span>
              </div>
              <p className="text-text-secondary text-lg font-medium max-w-sm leading-relaxed">
                The world's most advanced AI platform for professional product photography.
                Built for brands that demand perfection.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-text-primary uppercase tracking-widest text-sm">Product</h4>
              <ul className="space-y-3 text-text-muted font-bold">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="/docs" className="hover:text-primary transition-colors">API Docs</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-text-primary uppercase tracking-widest text-sm">Company</h4>
              <ul className="space-y-3 text-text-muted font-bold">
                <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="/blog" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="/terms" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-text-muted text-sm font-bold">
              © 2026 ProductPose AI. All rights reserved. Built with Next.js 15+ & Tailwind v4.
            </p>
            <div className="flex gap-8 text-text-muted font-black text-sm uppercase tracking-widest">
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
