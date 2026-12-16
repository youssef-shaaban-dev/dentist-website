"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { PatientVideoCard } from "@/components/ui/PatientVideoCard";
import { Video } from "lucide-react";

export function TreatmentsVideosSection() {
  const t = useTranslations("treatmentsPage.videos");
  const { isRtl } = useLanguage();

  return (
    <section
      id="video-testimonials"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip z-20 shadow-2xl"
    >
      <SplitSectionBackground inverted={!isRtl} waveVariant="B" />

      <div className="max-w-7xl mx-auto relative z-10 min-w-0">
        <div className="text-center max-w-3xl mx-auto mb-12 p-6 rounded-3xl bg-[#FCFAF5]/90 border border-[#C8A232]/35 shadow-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C8A232]/50 bg-white/90 shadow-xs mb-3">
            <Video className="w-3.5 h-3.5 text-[#955904]" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#955904] font-mono">
              {t("badge")}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-3">
            {t("heading")}
          </h2>

          <p className="text-xs sm:text-sm text-[#2A3B56] font-body leading-relaxed">
            {t("desc")}
          </p>
        </div>

        {/* The 2 Videos Centered in Each Half */}
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="w-full grid grid-cols-1 lg:grid-cols-2 items-start gap-8 lg:gap-10 min-h-0"
        >
          {/* Video 1: Centered in First Half */}
          <div className="w-full flex items-center justify-center px-2 sm:px-6 lg:px-10 xl:px-14 min-w-0">
            <div className="w-full max-w-[360px] sm:max-w-[400px] xl:max-w-[420px] mx-auto min-w-0">
              <PatientVideoCard
                src="/videos/1.mp4"
                title={t("items.0.title")}
                description={t("items.0.description")}
                patientTag={t("items.0.patientTag")}
                highlights={(t.raw("items.0.specs") as string[]) ?? []}
              />
            </div>
          </div>

          {/* Video 2: Centered in Second Half */}
          <div className="w-full flex items-center justify-center px-2 sm:px-6 lg:px-10 xl:px-14 min-w-0">
            <div className="w-full max-w-[360px] sm:max-w-[400px] xl:max-w-[420px] mx-auto min-w-0">
              <PatientVideoCard
                src="/videos/2.mp4"
                title={t("items.1.title")}
                description={t("items.1.description")}
                patientTag={t("items.1.patientTag")}
                highlights={(t.raw("items.1.specs") as string[]) ?? []}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}