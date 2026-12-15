
import ContactHero from "@/components/sections/ContactHero";
import ContactInformationSection from "@/components/sections/ContactInformationSection";
import ContactLocationSection from "@/components/sections/ContactLocationSection";
import ContactCTA from "@/components/sections/ContactCTA";

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInformationSection />
      <ContactLocationSection />
      <ContactCTA />
    </main>
  );
}
