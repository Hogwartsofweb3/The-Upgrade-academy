import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-warm-white text-charcoal">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
