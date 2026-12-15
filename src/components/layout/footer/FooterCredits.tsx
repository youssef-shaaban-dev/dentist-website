"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Info } from "lucide-react";

const MRCO_WEBSITE_URL = "https://mrco-egypt.com/";

export default function FooterCredits() {
  const t = useTranslations("footer");
  const [isAgencyPopoverOpen, setIsAgencyPopoverOpen] = useState(false);

  return (
    <div className="mt-5 pt-4 border-t border-[#C8A232]/15 flex flex-col items-center text-center gap-2 text-xs text-[#FDFBF7]/80 font-body">
      <p className="flex flex-wrap items-center justify-center gap-1.5">
        <span>{t("craftedWithLove")}</span>
        <span aria-hidden="true">❤️</span>
        <a
          href={MRCO_WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white underline decoration-[#DFBF57]/80 underline-offset-4 hover:text-[#DFBF57] transition-colors"
        >
          {t("developedBy")}
        </a>
      </p>

      <div
        className="relative inline-flex items-center justify-center"
        onMouseEnter={() => setIsAgencyPopoverOpen(true)}
        onMouseLeave={() => setIsAgencyPopoverOpen(false)}
      >
        <button
          type="button"
          onClick={() => setIsAgencyPopoverOpen((prev) => !prev)}
          onFocus={() => setIsAgencyPopoverOpen(true)}
          onBlur={() => setIsAgencyPopoverOpen(false)}
          aria-expanded={isAgencyPopoverOpen}
          className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-[11px] sm:text-xs text-[#FDFBF7]/75 hover:text-white transition-colors cursor-pointer pb-0.5 border-b border-dotted border-[#C8A232]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF57]/70 rounded-xs"
        >
          <strong className="font-semibold text-white underline decoration-white/60 underline-offset-4">
            {t("agencyLineBrand")}
          </strong>
          <span>{t("agencyLineRest")}</span>
          <Info className="w-3.5 h-3.5 text-[#DFBF57]/85 group-hover:text-[#DFBF57] shrink-0" />
        </button>

        {isAgencyPopoverOpen && (
          <div
            role="tooltip"
            className="
              fixed sm:absolute left-1/2 sm:left-1/2 -translate-x-1/2
              bottom-4 sm:bottom-full sm:mb-3
              w-[calc(100vw-2rem)] max-w-md sm:w-[440px]
              z-50 rounded-2xl bg-[#040F26]/98 border border-[#C8A232]/65
              shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md
              p-4 sm:p-5 text-center transition-all duration-200
            "
          >
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DFBF57]/85 mb-2 font-display">
              {t("agencyTooltipTitle")}
            </p>
            <p className="text-[11px] sm:text-xs text-[#FDFBF7]/85 leading-relaxed mb-2.5">
              {t("agencyTooltipBody1")}
            </p>
            <p className="text-[11px] sm:text-xs text-[#FDFBF7]/75 leading-relaxed">
              {t("agencyTooltipBody2")}
            </p>
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#C8A232]/65"
            />
          </div>
        )}
      </div>
    </div>
  );
}