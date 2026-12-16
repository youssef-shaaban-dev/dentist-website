"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import { Crown, CalendarCheck, Microscope, ArrowRight, ArrowLeft, ArrowUp } from "lucide-react";

export function HeritageCtaSection() {
  const t = useTranslations("heritagePage.cta");
  const tPrivacy = useTranslations("privacyPolicy");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <SplitSectionLayout
      waveVariant="B"
      mobileOrder="parchment-first"
      parchmentContent={
        <div className="w-full max-w-xl mx-auto flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#FCFAF5]/95 border border-[#C8A232]/40 shadow-xl backdrop-blur-md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/95 shadow-xs mb-4 w-fit mx-auto">
            <Crown className="w-3.5 h-3.5 text-[#955904] fill-[#955904]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
              MAGNIFICENT SMILE HERITAGE
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-3 text-center">
            {t("title")}
          </h2>

          <p className="text-xs sm:text-sm text-[#2A3B56]/85 font-body leading-relaxed max-w-xl mb-6 text-center">
            {t("desc")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
            <Link
              href={`/${locale}/clinics#booking`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(200,162,50,0.35)] hover:shadow-[0_8px_30px_rgba(200,162,50,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-white" />
              <span>{t("btn")}</span>
              <ArrowIcon className="w-4 h-4 text-white" />
            </Link>

            <Link
              href={`/${locale}/laboratory`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#C8A232]/60 hover:bg-[#FAF1DD] text-[#0F266A] font-bold text-xs sm:text-sm tracking-wider uppercase transition-all"
            >
              <Microscope className="w-4 h-4 text-[#955904]" />
              <span>{t("labBtn")}</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-[#955904] hover:text-[#0F266A] transition-colors cursor-pointer"
          >
            <span>{tPrivacy("backToTop")}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Royal Emblem & Heritage Crest Card */}
          <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-[#082661] via-[#04173D] to-[#020B1D] border-2 border-[#DFBF57]/75 shadow-[0_16px_45px_rgba(1,32,82,0.65)] p-8 sm:p-10 flex flex-col items-center justify-center text-center">
            {/* Curved Gold Arc Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 500 220"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
            >
              <path
                d="M -20,20 C 80,180 170,210 250,210 C 330,210 420,180 520,20"
                fill="none"
                stroke="#DFBF57"
                strokeWidth="1.5"
                strokeOpacity="0.45"
              />
              <path
                d="M 20,0 C 100,150 175,180 250,180 C 325,180 400,150 480,0"
                fill="none"
                stroke="#C8A232"
                strokeWidth="1"
                strokeOpacity="0.25"
              />
            </svg>

            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 mb-4 rounded-full p-1 bg-gradient-to-br from-[#F6E29F] via-[#C8A232] to-[#955904] shadow-[0_0_35px_rgba(223,191,87,0.4)]">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#020B1D]">
                <Image
                  src="/logo.webp"
                  alt="Magnificent Smile Group"
                  fill
                  sizes="112px"
                  className="object-contain p-1"
                />
              </div>
            </div>

            <span className="relative z-10 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-[#FAF1DD]/80 mb-2">
              MAGNIFICENT SMILE GROUP
            </span>

            <h3 className="relative z-10 text-lg sm:text-xl font-bold font-display italic text-[#DFBF57] mb-2">
              {t("labCardTitle")}
            </h3>

            <p className="relative z-10 text-xs text-[#FAF1DD]/80 font-body max-w-xs leading-relaxed">
              {t("labCardDesc")}
            </p>
          </div>
        </div>
      }
    />
  );
}
