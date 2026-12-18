"use client";

import { useTranslations } from "next-intl";
import {
  HeritageHeroSection,
  HeritageStorySection,
  HeritagePlaqueSection,
  HeritageCtaSection,
} from "@/components/heritage";

export default function OurHeritagePage() {
  const t = useTranslations("heritagePage");

  const plaque1Data = {
    id: t("plaque1.id"),
    plaqueNumber: t("plaque1.plaqueNumber"),
    eyebrow: t("plaque1.eyebrow"),
    titleLead: t("plaque1.titleLead"),
    titleAccent: t("plaque1.titleAccent"),
    hieroglyphsText: t("plaque1.hieroglyphsText"),
    translation: t("plaque1.translation"),
  };

  const plaque2Data = {
    id: t("plaque2.id"),
    plaqueNumber: t("plaque2.plaqueNumber"),
    eyebrow: t("plaque2.eyebrow"),
    titleLead: t("plaque2.titleLead"),
    titleAccent: t("plaque2.titleAccent"),
    hieroglyphsText: t("plaque2.hieroglyphsText"),
    translation: t("plaque2.translation"),
  };

  return (
    <>
      {/* 1. HERO WITH HESY-RA COVER & HIS STORY / OUR CRAFT BUTTONS */}
      <HeritageHeroSection />

      {/* 2. HIS STORY: BEFORE DENTISTRY HAD A NAME */}
      <HeritageStorySection />

      {/* 3. WALL PLAQUE I: HESY-RA LEGACY */}
      <HeritagePlaqueSection plaque={plaque1Data} isFirst={true} />

      {/* 4. WALL PLAQUE II: ROYAL MASTERPIECE PHILOSOPHY */}
      <HeritagePlaqueSection plaque={plaque2Data} isFirst={false} />

      {/* 5. CLOSING EMBLEM & SLOGAN */}
      <HeritageCtaSection />
    </>
  );
}
