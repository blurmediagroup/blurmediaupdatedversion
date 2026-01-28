import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import ProcessSection from "@/components/process-section";
import { WhyChooseUs } from "@/components/why-choose-us";
import { CTASection } from "@/components/cta-section";
import { FAQSection } from "@/components/faq-section";
import { VideoShowcase } from "@/components/video-showcase";

import FooterCTA from "@/components/footer-cta";
import Footer  from "@/components/footer";
import "./globals.css";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <VideoShowcase />
      <ProcessSection />
      <WhyChooseUs />
      <FAQSection />
      {/* <CTASection /> */}
      <FooterCTA />
      <Footer/>
    </>
  );
}
