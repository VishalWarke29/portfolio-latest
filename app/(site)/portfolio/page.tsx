import { AboutTeaserSection } from "@/components/sections/AboutTeaserSection";
import { CapabilityMarquee } from "@/components/sections/CapabilityMarquee";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PinnedSceneReveal } from "@/components/motion/PinnedSceneReveal";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { projects } from "@/data/projects";

export default function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <CapabilityMarquee />
      <AboutTeaserSection />
      <PinnedSceneReveal projects={projects} />
      <SelectedWorkSection projects={projects} />
      <ContactCtaSection />
    </>
  );
}
