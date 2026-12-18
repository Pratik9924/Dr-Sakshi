import ClinicalExpertiseSection from "@/components/ClinicalExpertiseSection";
import ContactEducationSection from "@/components/ContactEducationSection";
import ExcellenceSection from "@/components/ExcellenceSection";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import ProfessionalJourneySection from "@/components/ProfessionalJourneySection";
import WhyChooseMeSection from "@/components/WhyChooseMeSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-white">
      <HeroSection />
      <WhyChooseMeSection />
      <ExcellenceSection />
      <ClinicalExpertiseSection />
      <ContactEducationSection />
      <LocationSection />
      <ProfessionalJourneySection />
      <FooterSection />
    </main>
  );
}
