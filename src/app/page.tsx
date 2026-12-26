import { CurriculumCarousel } from "@/components/CurriculumCarousel";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { VisionPillarsSection } from "@/components/VisionPillarsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-warm-white text-charcoal">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <VisionPillarsSection />
        <TargetAudienceSection />
        <CurriculumCarousel />
      </main>
    </div>
  );
}
