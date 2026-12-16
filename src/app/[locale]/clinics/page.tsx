"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ClinicsHeroSection,
  ClinicsBranchesSection,
  ClinicsBookingSection,
  type ClinicBranch,
} from "@/components/clinics";

const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: "hurghada",
    anchor: "hurghada",
    name: "Hurghada",
    nameAr: "الغردقة",
    address: "Al Kawthar, Metro St., Hurghada, Red Sea",
    addressAr: "الكوثر، شارع مترو، الغردقة، البحر الأحمر",
    phone: "01122208262",
    phoneRaw: "+201122208262",
    mapUrl: "https://maps.app.goo.gl/VYLEqzofJDYiYi3F7",
    images: ["/images/clinics/hurghada/1.webp","/images/clinics/hurghada/2.webp"],
  },
  {
    id: "sheikh-zayed",
    anchor: "sheikh-zayed",
    name: "Beverly Hills — Sheikh Zayed",
    nameAr: "بيفرلي هيلز — الشيخ زايد",
    address: "Icon Mall, Gate 9, Beverly Hills, Sheikh Zayed",
    addressAr: "آيكون مول، بوابة ٩، بيفرلي هيلز، الشيخ زايد",
    phone: "01114159449",
    phoneRaw: "+201114159449",
    mapUrl: "https://maps.app.goo.gl/9h2HqRouyZUVGhNS9",
    image: "/images/clinics/baverly/1.webp",
    featured: true,
  },
  {
    id: "giza",
    anchor: "giza",
    name: "Pyramids Road — Giza",
    nameAr: "طريق الأهرامات — الجيزة",
    address: "El Taawun, Haram St., Giza",
    addressAr: "التعاون، شارع الهرم، الجيزة",
    phone: "01124336636",
    phoneRaw: "+201124336636",
    mapUrl: "https://maps.app.goo.gl/LCEE7mHUSBDcFVgq9",
    image: "/images/clinics/haram/1.webp",
  },
];

export default function ClinicsPage() {
  const t = useTranslations("clinicsPage");
  const treatmentOptions = t.raw("treatmentOptions") as string[] | undefined;
  const [selectedBranch, setSelectedBranch] = useState("sheikh-zayed");
  const [selectedTreatment, setSelectedTreatment] = useState(treatmentOptions?.[0] ?? "Clear Aligners");

  return (
    <>
      {/* SECTION 1: HERO */}
      <ClinicsHeroSection />

      {/* SECTION 2: 3 CLINIC BRANCHES */}
      <ClinicsBranchesSection
        branches={CLINIC_BRANCHES}
        onSelectBranch={(branchId) => {
          setSelectedBranch(branchId);
          const bookingEl = document.getElementById("booking");
          if (bookingEl) {
            bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
      />

      {/* SECTION 3: APPOINTMENT REQUEST FORM */}
      <ClinicsBookingSection
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
        selectedTreatment={selectedTreatment}
        setSelectedTreatment={setSelectedTreatment}
      />
    </>
  );
}