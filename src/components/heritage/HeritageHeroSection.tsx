"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import { Sparkles, QrCode, ArrowDown, Scroll, Crown } from "lucide-react";

export function HeritageHeroSection() {
  const t = useTranslations("heritagePage.hero");
  const tBanner = useTranslations("heritagePage.qrBanner");
  const { isRtl } = useLanguage();
  const [scannedHash, setScannedHash] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash === "#hesy-ra" || hash === "#royal-masterpiece") {
        setScannedHash(hash);
      }
    }
  }, []);

  const scrollToPlaque = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <SplitSectionLayout
      waveVariant="A"
      mobileOrder="parchment-first"
      parchmentContent={
        <div className="w-full max-w-xl mx-auto flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#FCFAF5]/95 border border-[#C8A232]/35 shadow-xl backdrop-blur-md">
          {/* Scanned via QR Notification Banner */}
          {scannedHash && (
            <div className="mb-5 w-full p-3 rounded-2xl bg-gradient-to-r from-[#DFBF57]/20 via-[#DFBF57]/10 to-transparent border border-[#DFBF57] shadow-sm flex items-center justify-between gap-2.5 animate-fadeIn">
              <div className="flex items-center gap-2 text-start">
                <div className="w-7 h-7 rounded-lg bg-[#955904] text-white flex items-center justify-center shrink-0">
                  <QrCode className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-body text-[#0F266A] font-bold">
                  {tBanner("scannedBadge")}
                </span>
              </div>
              <button
                type="button"
                onClick={() => scrollToPlaque(scannedHash.replace("#", ""))}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-[#955904] text-white text-[11px] font-bold hover:bg-[#7a4803] transition-colors cursor-pointer"
              >
                {isRtl ? "عرض اللوحة ↓" : "View Plaque ↓"}
              </button>
            </div>
          )}

          {/* Golden Capsule Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/90 shadow-xs mb-4 w-fit mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#955904]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
              {t("badge")}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display text-[#0F266A] leading-[1.25] mb-3 text-center">
            {t("heading")}
          </h1>

          {/* Subheading */}
          <p className="text-xs sm:text-sm font-bold font-display text-[#955904] mb-3 text-center">
            {t("subheading")}
          </p>

          {/* Description */}
          <p className="text-xs sm:text-[13px] text-[#2A3B56]/85 font-body leading-relaxed mb-6 max-w-xl text-center">
            {t("desc")}
          </p>

          {/* Quick Jump Wall Plaque Cards */}
          <div className="w-full">
            <p className="text-[11px] font-mono font-bold text-[#955904] uppercase tracking-wider mb-2.5 text-center">
              {t("quickJumpLabel")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-start">
              {/* Plaque 1 Button */}
              <button
                type="button"
                onClick={() => scrollToPlaque("hesy-ra")}
                className="p-3.5 rounded-2xl bg-white border border-[#C8A232]/40 hover:border-[#955904] hover:shadow-md transition-all duration-300 flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF1DD] text-[#955904] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Scroll className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#955904] font-bold block">
                      {isRtl ? "اللوحة الأولى (سقارة)" : "Plaque I (Saqqara)"}
                    </span>
                    <span className="text-xs font-bold font-display text-[#0F266A] group-hover:text-[#955904] transition-colors line-clamp-1">
                      {t("plaque1Btn")}
                    </span>
                  </div>
                </div>
                <ArrowDown className="w-3.5 h-3.5 text-[#955904] group-hover:translate-y-0.5 transition-transform shrink-0" />
              </button>

              {/* Plaque 2 Button */}
              <button
                type="button"
                onClick={() => scrollToPlaque("royal-masterpiece")}
                className="p-3.5 rounded-2xl bg-white border border-[#C8A232]/40 hover:border-[#955904] hover:shadow-md transition-all duration-300 flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF1DD] text-[#955904] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Crown className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#955904] font-bold block">
                      {isRtl ? "اللوحة الثانية (الفلسفة)" : "Plaque II (Philosophy)"}
                    </span>
                    <span className="text-xs font-bold font-display text-[#0F266A] group-hover:text-[#955904] transition-colors line-clamp-1">
                      {t("plaque2Btn")}
                    </span>
                  </div>
                </div>
                <ArrowDown className="w-3.5 h-3.5 text-[#955904] group-hover:translate-y-0.5 transition-transform shrink-0" />
              </button>
            </div>
          </div>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Museum Relief Showcase Card */}
          <div className="relative w-full min-h-fit sm:aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#0c1a38] via-[#030E26] to-[#081b40] border-2 border-[#C8A232]/80 shadow-[0_16px_45px_rgba(1,32,82,0.65)] px-4 pt-5 pb-4 sm:p-6 flex flex-col items-center justify-between text-center group gap-2.5">
            {/* Pharaonic Gold Corner Ornaments */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#DFBF57] pointer-events-none" />

            {/* Ambient Halo */}
            <div className="absolute inset-0 bg-[#DFBF57]/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Clinic Hesy-Ra Emblem */}
              <div className="relative w-16 h-16 sm:w-24 sm:h-24 mb-2.5 sm:mb-4">
                <Image
                  src="/logo.png"
                  alt="Hesy-Ra Emblem"
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-[0_4px_20px_rgba(223,191,87,0.7)] group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>

              {/* Ancient Hieroglyphic Title of Hesy-Ra */}
              <div
                className="text-lg sm:text-2xl text-[#DFBF57] tracking-[0.2em] sm:tracking-[0.25em] mb-1.5 sm:mb-2 font-serif select-all drop-shadow-[0_2px_10px_rgba(223,191,87,0.5)]"
                style={{
                  fontFamily: "'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Gardiner', serif",
                }}
              >
                𓅨𓂋𓇋𓃀𓎛𓋴𓈖𓅱
              </div>

              <span className="text-[10px] sm:text-xs font-mono font-bold text-[#FAF1DD]/90 tracking-widest uppercase block mb-0.5 sm:mb-1">
                WER-IBEH-SENJW • ور إبحي سنّو
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-[#DFBF57] block leading-relaxed">
                {isRtl
                  ? "كبير أطباء الأسنان • الملك زوسر ٢٦٠٠ ق.م"
                  : "Chief of Dentists & Physicians • King Djoser 2600 BCE"}
              </span>
            </div>

            {/* Bottom Relief Capsule */}
            <div className="relative z-10 w-full mt-1 p-2 sm:p-2.5 rounded-xl bg-[#011438]/90 backdrop-blur-md border border-[#DFBF57]/40 text-center shadow-md">
              <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase block">
                {isRtl
                  ? "أقدم طبيب أسنان في التاريخ البشري • سقارة"
                  : "First Recorded Dentist in Human History • Saqqara"}
              </span>
            </div>
          </div>
        </div>
      }
    />
  );
}