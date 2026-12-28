"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { AboutCoachSection } from "@/components/AboutCoachSection";
import { ApplicationSection } from "@/components/ApplicationSection";
import { CoreValuesMarquee } from "@/components/CoreValuesMarquee";
import { CurriculumCarousel } from "@/components/CurriculumCarousel";
import { FaqSection } from "@/components/FaqSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { VisionPillarsSection } from "@/components/VisionPillarsSection";
import type { PlanId } from "@/data/plans";

export function OrderedLifePage() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("full-year");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-warm-white text-charcoal">
        <ScrollProgress />
        <Navbar />
        <main>
          <HeroSection />
          <CoreValuesMarquee />
          <VisionPillarsSection />
          <TargetAudienceSection />
          <CurriculumCarousel />
          <HowItWorksSection />
          <PricingSection
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />
          <ApplicationSection
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />
          <AboutCoachSection />
          <FaqSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
