import { MadeWithDyad } from "@/components/made-with-dyad";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { PricingSection } from "@/components/pricing-section";
import { TestimonialsSection } from "@/components/testimonials-section"; // Import TestimonialsSection

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-fairgo-dark-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection /> {/* Add TestimonialsSection here */}
        {/* Additional sections will go here */}
      </main>
      <MadeWithDyad />
    </div>
  );
}