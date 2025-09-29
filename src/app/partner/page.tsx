import { PartnerForm } from "@/components/partner-form";
import { Navbar } from "@/components/navbar";
import { FooterSection } from "@/components/footer-section";

export default function PartnerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-fairgo-dark-background">
      <Navbar />
      <main className="flex-1">
        <PartnerForm />
      </main>
      <FooterSection />
    </div>
  );
}