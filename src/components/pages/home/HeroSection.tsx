"use client";

import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";

/**
 * Hero section with animated aurora gradient background.
 * Centered white text with display-lg headline and two CTA buttons.
 */
export function HeroSection() {
  return (
    <section
      className="relative min-h-[870px] flex items-center justify-center overflow-hidden bg-primary"
      aria-label="Hero"
    >
      {/* Animated aurora background */}
      <AuroraBackground className="opacity-50" />

      {/* Vignette overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0, 44, 31, 0.7) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 text-center">
        <h1 className="text-display-lg-mobile md:text-display-lg text-white mb-6">
          Modern Financial Guidance,
          <br />
          Rooted in Trust
        </h1>
        <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-10">
          Hammond &amp; Smith combines 25 years of expertise with forward-thinking
          strategies to protect and grow your financial future.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-primary-fixed text-accent-foreground text-label-lg rounded-lg hover:bg-primary-fixed-dim transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center px-8 py-4 border-2 border-white text-white text-label-lg rounded-lg hover:bg-white/10 transition-colors"
          >
            Our Expertise
          </Link>
        </div>
      </div>
    </section>
  );
}
