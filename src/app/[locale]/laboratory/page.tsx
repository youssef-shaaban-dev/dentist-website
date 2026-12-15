import {
  LabHeroSection,
  LabServicesSection,
  LabMaterialsGallerySection,
  LabClosingSection,
} from "@/components/laboratory";

export default function LaboratoryPage() {

  return (
    <>
      {/* SECTION 1: HERO */}
      <LabHeroSection />

      {/* SECTION 2: 7 LAB SERVICES */}
      <LabServicesSection />

      {/* SECTION 3: MATERIALS & GALLERY */}
      <LabMaterialsGallerySection />

      {/* SECTION 4: CLOSING ACTION */}
      <LabClosingSection />
    </>
  );
}
