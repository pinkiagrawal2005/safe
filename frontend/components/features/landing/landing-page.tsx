
"use client";

import { MotionConfig } from "framer-motion";

import { MarketingNavbar } from "./marketing-navbar";
import { LandingHero } from "./landing-hero";
import { PracticeStudio } from "./practice-studio";
import { FeatureSection } from "./feature-section";
import { FAQSection } from "./faq-section";
import { FinalCTA } from "./final-cta";
import { Footer } from "@/components/layout/footer";

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-full flex-1 flex-col bg-white text-slate-900">

        <MarketingNavbar />

        <main className="flex-1">

          {/* Hero */}
          <LandingHero />

          {/* Practice Studio */}
          <PracticeStudio />

          {/* Features */}
          <FeatureSection />

          {/* FAQ */}
          <FAQSection />

          {/* Final CTA */}
          <FinalCTA />

        </main>

        {/* Footer */}
        <Footer />

      </div>
    </MotionConfig>
  );
}
