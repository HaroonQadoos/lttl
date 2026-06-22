
import BigWellnessSection from "@/sections/BigWellnessSection";
import EligibilitySection from "@/sections/EligibilitySection";
import HeroSection from "@/sections/HeroSection";
import MarqueeSection from "@/sections/MarqueeSection";
import PersonalizedPlanSection from "@/sections/PersonalizedPlanSection";
import SwitchToLttlSection from "@/sections/SwitchToLttlSection";
import ThreeStepsSection from "@/sections/ThreeStepsSection";
import TreatmentPlanSection from "@/sections/TreatmentPlanSection";
import PartnersMarqueeSection from "@/sections/PartnersMarqueSection";
import TestimonialsMarqueeSection from "@/sections/TestimonialsMarqueeSection";
import FAQSection from "@/sections/FAQSection";
import CTASection from "@/sections/CTASection";
import ContactSection from "@/sections/ContactSection";
import FooterSection from "@/sections/FooterSection";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <HeroSection />
      <MarqueeSection />
      {/* <PersonalizedPlanSection /> */}
      <TreatmentPlanSection />
      <ThreeStepsSection/>
      <PersonalizedPlanSection/>
      <EligibilitySection/>
      <SwitchToLttlSection/>
      <BigWellnessSection/>
      <PartnersMarqueeSection/>
      <TestimonialsMarqueeSection/>
      <FAQSection />
      <CTASection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
