import dynamic from "next/dynamic";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionsSection } from "@/components/home/DivisionsSection";

const SmileTransformations = dynamic(() =>
  import("@/components/home/SmileTransformations").then(
    (m) => m.SmileTransformations
  )
);
const OurDoctors = dynamic(() =>
  import("@/components/home/OurDoctors").then((m) => m.OurDoctors)
);
const LocationsBookingSection = dynamic(() =>
  import("@/components/home/LocationsBookingSection").then(
    (m) => m.LocationsBookingSection
  )
);
const AlignersHomeSection = dynamic(() =>
  import("@/components/home/AlignersHomeSection").then(
    (m) => m.AlignersHomeSection
  )
);
const LaboratoryHomeSection = dynamic(() =>
  import("@/components/home/LaboratoryHomeSection").then(
    (m) => m.LaboratoryHomeSection
  )
);

export default function Home() {
  return (
    <>
      {/* 1. Section 01: Hero Section */}
      <HeroSection />

      {/* 2. Section 02: Our Divisions (#divisions) */}
      <DivisionsSection />

      {/* 3. Section 03: Smile Transformations (See the Difference) */}
      <SmileTransformations />

      {/* 4. Section 04: Our Doctors (5 Doctors in exact order) */}
      <OurDoctors />

      {/* 5. Section 05: Our Locations and Booking (3 Branches -> /clinics) */}
      <LocationsBookingSection />

      {/* 6. Section 06: The Magnificent Aligners */}
      <AlignersHomeSection />

      {/* 7. Section 07: Magnificent Smile Dental Lab */}
      <LaboratoryHomeSection />
    </>
  );
}
