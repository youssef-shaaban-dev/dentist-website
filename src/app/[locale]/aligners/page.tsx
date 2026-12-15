import {
  AlignersHeroSection,
  AlignersAdvantagesSection,
  AlignersJourneySection,
  AlignersFaqSection,
  AlignersClosingSection,
} from "@/components/aligners";

export default function AlignersPage() {

  return (
    <>
      {/* 1. Hero / Intro */}
      <AlignersHeroSection />

      {/* 2. 7 Advantages */}
      <AlignersAdvantagesSection />

      {/* 3. Treatment Journey */}
      <AlignersJourneySection />

      {/* 4. Frequently Asked Questions */}
      <AlignersFaqSection />

      {/* 5. Closing Consultation Actions */}
      <AlignersClosingSection />
    </>
  );
}
