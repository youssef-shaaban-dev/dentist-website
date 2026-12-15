import {
  TreatmentsHeroSection,
  TreatmentsSpecialtiesSection,
  TreatmentsGallerySection,
  TreatmentsVideosSection,
  TreatmentsClosingSection,
} from "@/components/treatments";

export default function TreatmentsPage() {

  return (
    <>
      {/* SECTION 1: HERO */}
      <TreatmentsHeroSection />

      {/* SECTION 2: 8 SPECIALIZED TREATMENTS + VIP EXPERIENCE CARD */}
      <TreatmentsSpecialtiesSection />

      {/* SECTION 3: REAL PATIENT VIDEO STORIES */}
      <TreatmentsVideosSection />

      {/* SECTION 4: CLINICAL SMILE GALLERY */}
      <TreatmentsGallerySection />

      {/* SECTION 5: CONSULTATION ACTION */}
      <TreatmentsClosingSection />
    </>
  );
}
