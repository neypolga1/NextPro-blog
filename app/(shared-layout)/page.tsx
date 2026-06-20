import HeroSection from "@/components/web/HeroSection";
import PortfolioSection from "@/components/web/PortfolioSection";
import ReviewsSection from "@/components/web/ReviewsSection";
import ContactSection from "@/components/web/ContactSection";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <PortfolioSection />
      <ReviewsSection />
      <ContactSection />
    </div>
  );
}

