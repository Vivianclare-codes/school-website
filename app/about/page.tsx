
import AboutHero from "@/components/sections/AboutHero";
import OurStorySection from "@/components/sections/OurStorySection";
import OurVisionSection from "@/components/sections/OurVisionSection";
import OurMissionSection from "@/components/sections/OurMissionSection";
import OurCoreValuesSection from "@/components/sections/OurCoreValuesSection";
import AboutCTA from "@/components/sections/AboutCTA";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStorySection />
      <OurVisionSection />
      <OurMissionSection />
      <OurCoreValuesSection />
      <AboutCTA />
    </>
  );
}
