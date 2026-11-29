"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import { Cpu, ArrowRight, ArrowLeft } from "lucide-react";

export function LabHeroSection() {
  const t = useTranslations("labPage");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <SplitSectionLayout
      waveVariant="A"
      mobileOrder="royalblue-first"
      parchmentContent={
        <div className="w-full max-w-xl mx-auto flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#011638]/85 backdrop-blur-md border border-[#DFBF57]/35 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#DFBF57]/50 bg-[#012052]/90 shadow-xs mb-4 w-fit mx-auto">
            <Cpu className="w-3.5 h-3.5 text-[#DFBF57]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#DFBF57] font-mono">
              {t("brandName")}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display text-white leading-[1.25] mb-4 text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {t("headline")}
          </h1>

          <p className="text-sm sm:text-base md:text-[17px] text-[#FAF1DD]/90 font-body leading-relaxed mb-8 max-w-2xl mx-auto whitespace-pre-line text-center">
            {t("websiteCopy")}
          </p>

          <div className="flex justify-center">
            <Link
              href={`/${locale}/for-dentists#enquiry`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(200,162,50,0.35)] hover:shadow-[0_8px_30px_rgba(200,162,50,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t("closingCta")}</span>
              <ArrowIcon className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      }
      royalBlueContent={
        <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden bg-[#0A1128] border-2 border-[#C8A232]/75 shadow-[0_20px_50px_rgba(1,32,82,0.7)] mx-auto group">
          <Image
            src="/images/dental-lab-full.webp"
            alt="Magnificent Smile Dental Lab"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-top group-hover:scale-102 transition-transform duration-700"
            priority
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020B1D]/85 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-[#011438]/90 backdrop-blur-md border border-[#DFBF57]/45 text-center shadow-lg">
            <span
              className="text-[11px] sm:text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block"
              dir={isRtl ? "rtl" : "ltr"}
            >
              {t("techBadge")}
            </span>
          </div>
        </div>
      }
    />
  );
}
