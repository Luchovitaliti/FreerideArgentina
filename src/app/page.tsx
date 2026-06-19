import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturedEventSection from "@/components/FeaturedEventSection";
import AthleteHighlightSection from "@/components/AthleteHighlightSection";
import NewsSection from "@/components/NewsSection";
import SponsorsSection from "@/components/SponsorsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedEventSection />
      <AthleteHighlightSection />
      <NewsSection />
      <SponsorsSection />
    </>
  );
}
