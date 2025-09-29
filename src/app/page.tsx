import { MadeWithDyad } from "@/components/made-with-dyad";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
// import { PricingSection } from "@/components/pricing-section"; // Removed PricingSection
import { TestimonialsSection } from "@/components/testimonials-section";
import { CtaSection } from "@/components/cta-section";
import { FooterSection } from "@/components/footer-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section"; // Import ContactSection
import { RidePricingSection } from "@/components/ride-pricing-section"; // Import new RidePricingSection

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-fairgo-dark-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <RidePricingSection /> {/* Add new RidePricingSection here */}
        <TestimonialsSection />
        <AboutSection />
        <ContactSection /> {/* Add ContactSection here */}
        <CtaSection />
      </main>
      <FooterSection />
      <MadeWithDyad />
    </div>
  );
}