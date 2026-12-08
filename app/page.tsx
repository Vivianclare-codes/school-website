
import HomeHero from "@/components/sections/HomeHero";
import LearningStages from "@/components/sections/LearningStages";
import WelcomeSection from "@/components/sections/WelcomeSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import SchoolLifeSection from "@/components/sections/SchoolLifeSection";
import LatestNewsSection from "@/components/sections/LatestNewsSection";
import AdmissionsCTA from "@/components/sections/AdmissionsCTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <LearningStages />
      <WelcomeSection />
      <WhyChooseSection />
      <SchoolLifeSection />
      <LatestNewsSection />
      <AdmissionsCTA />
    </>
  );
}
