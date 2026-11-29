"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import {
  HeritageHeroSection,
  HeritagePlaqueSection,
  HeritageCtaSection,
} from "@/components/heritage";

export default function OurHeritagePage() {
  const t = useTranslations("heritagePage");
  const { isRtl } = useLanguage();

  const plaque1Data = {
    id: t("plaque1.id"),
    plaqueNumber: t("plaque1.plaqueNumber"),
    badge: t("plaque1.badge"),
    title: t("plaque1.title"),
    subtitle: t("plaque1.subtitle"),
    hieroglyphsTitle: t("plaque1.hieroglyphsTitle"),
    hieroglyphsText: t("plaque1.hieroglyphsText"),
    translationTitle: t("plaque1.translationTitle"),
    translation: t("plaque1.translation"),
    historicalContext: t("plaque1.historicalContext"),
    points: t.raw("plaque1.points") || [],
  };

  const plaque2Data = {
    id: t("plaque2.id"),
    plaqueNumber: t("plaque2.plaqueNumber"),
    badge: t("plaque2.badge"),
    title: t("plaque2.title"),
    subtitle: t("plaque2.subtitle"),
    hieroglyphsTitle: t("plaque2.hieroglyphsTitle"),
    hieroglyphsText: t("plaque2.hieroglyphsText"),
    translationTitle: t("plaque2.translationTitle"),
    translation: t("plaque2.translation"),
    historicalContext: t("plaque2.historicalContext"),
    points: t.raw("plaque2.points") || [],
  };

  return (
    <main className="relative w-full overflow-x-hidden pt-20 sm:pt-24" dir={isRtl ? "rtl" : "ltr"}>
      {/* 1. HERO WITH CLINIC EMBLEM & QUICK JUMP */}
      <HeritageHeroSection />

      {/* 2. WALL PLAQUE I: HESY-RA LEGACY */}
      <HeritagePlaqueSection
        plaque={plaque1Data}
        isFirst={true}
        nextPlaqueId="royal-masterpiece"
        nextPlaqueTitle={
          isRtl
            ? "استعراض اللوحة الثانية (التحفة الملكية) ←"
            : "Explore Plaque II (Royal Masterpiece) →"
        }
      />

      {/* 3. WALL PLAQUE II: ROYAL MASTERPIECE PHILOSOPHY */}
      <HeritagePlaqueSection
        plaque={plaque2Data}
        isFirst={false}
        nextPlaqueId="hesy-ra"
        nextPlaqueTitle={
          isRtl
            ? "العودة للوحة الأولى (حسي رع) ↑"
            : "Back to Plaque I (Hesy-Ra) ↑"
        }
      />

      {/* 4. CLOSING HERITAGE CTA & VIP HOTLINE */}
      <HeritageCtaSection />
    </main>
  );
}
