
import NewsEventsHero from "@/components/sections/NewsEventsHero";
import FeaturedNewsSection from "@/components/sections/FeaturedNewsSection";
import NewsGridSection from "@/components/sections/NewsGridSection";
import UpcomingEventsSection from "@/components/sections/UpcomingEventsSection";
import NewsEventsCTA from "@/components/sections/NewsEventsCTA";

export default function NewsEventsPage() {
  return (
    <main>
      <NewsEventsHero />
      <FeaturedNewsSection />
      <NewsGridSection />
      <UpcomingEventsSection />
      <NewsEventsCTA />
    </main>
  );
}
