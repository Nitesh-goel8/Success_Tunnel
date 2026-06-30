import { HeroSection } from "@/components/home/HeroSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { HowWeWork } from "@/components/home/HowWeWork";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { FAQSection } from "@/components/home/FAQSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <AboutPreview />
      <WhyChooseUs />
      <ServicesGrid />
      <IndustriesSection />
      <HowWeWork />
      <TestimonialsSection />
      <CaseStudiesSection />
      <FAQSection />
      <ContactCTA />
      <NewsletterSection />
    </>
  );
}
