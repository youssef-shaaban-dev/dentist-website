import {
  DentistsHeroSection,
  DentistsFaqSection,
  DentistsEnquirySection,
} from "@/components/for-dentists";

export default function ForDentistsPage() {

  return (
    <>
      {/* SECTION 1: HERO */}
      <DentistsHeroSection />

      {/* SECTION 2: DENTIST FAQS */}
      <DentistsFaqSection />

      {/* SECTION 3: B2B ENQUIRY FORM */}
      <DentistsEnquirySection />
    </>
  );
}
