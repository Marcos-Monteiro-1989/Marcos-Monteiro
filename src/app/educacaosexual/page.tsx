import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ChallengeSection } from "@/components/ChallengeSection";
import { ModulesSection } from "@/components/ModulesSection";
import { TransformationSection } from "@/components/TransformationSection";
import { SpecialistSection } from "@/components/SpecialistSection";
import { DeliverablesSection } from "@/components/DeliverablesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { OfferSection } from "@/components/OfferSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function EducacaoSexualPage() {
  return (
    <>
      <Header variant="course" />
      <main id="topo">
        <HeroSection />
        <ChallengeSection />
        <ModulesSection />
        <TransformationSection />
        <SpecialistSection />
        <DeliverablesSection />
        <TestimonialsSection />
        <OfferSection />
        <FaqSection />
      </main>
      <Footer variant="course" />
    </>
  );
}
