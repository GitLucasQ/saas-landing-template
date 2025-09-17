import CallToActionSection from "@/components/CallToActionSection";
import ContactFormSection from "@/components/ContactFormSection";
import FaqSection from "@/components/FaqSection";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen">
      <Navbar />
      <main className="w-full flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactFormSection />
        <CallToActionSection />
      </main>
      <Footer />
    </div>
  );
}
