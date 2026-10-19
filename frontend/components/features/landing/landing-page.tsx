"use client";

import { MotionConfig } from "framer-motion";
import { Footer } from "@/components/layout/footer";
import { MarketingNavbar } from "./marketing-navbar";
import { LandingHero } from "./landing-hero";
import { PracticeStudio } from "./practice-studio";

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-full flex-1 flex-col bg-surface text-slate-900">
        <MarketingNavbar />
        <main className="flex-1">
          <LandingHero />
          <PracticeStudio />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
