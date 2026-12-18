import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/home/Marquee";
import { AboutSection } from "@/components/home/AboutSection";
import { SpeakersSection } from "@/components/sections/SpeakersSection";
import { CTASection } from "@/components/home/CTASection";
import { getPartners } from '@/lib/data';

export default function Home() {
  const partners = getPartners();

  return (
    <main className="min-h-screen bg-background">
      <HeroSection initialPartners={partners} />
      <Marquee />
      <SpeakersSection />
      <AboutSection />
      <CTASection />
    </main>
  );
}
