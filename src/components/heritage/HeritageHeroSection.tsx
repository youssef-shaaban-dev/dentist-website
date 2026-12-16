"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { Sparkles, QrCode, ArrowDown } from "lucide-react";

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
    <section className="relative w-full bg-[#FDFBF7] overflow-hidden z-20 shadow-xl pt-16 sm:pt-20">
      {/* Mobile Top Panoramic Banner (< lg) — 100% uncropped 16:9 */}
      <div className="lg:hidden relative w-full bg-[#FDFBF7]">
        <div className="relative w-full aspect-[16/9] overflow-hidden">
          <Image
            src="/images/heritage-hesyra-hero.webp"
            alt={t("hesyRaTitle")}
            fill
            sizes="100vw"
            className={`object-contain ${isRtl ? "scale-x-[-1]" : ""}`}
            priority
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FDFBF7] to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Desktop Full-Bleed Cover Hero (>= lg) + Mobile Stacked Hero (< lg) */}
      <div className="relative w-full lg:min-h-[600px] xl:min-h-[650px] flex items-center bg-[#FAF1DC] overflow-hidden">
        {/* Desktop 2.20:1 Full-Bleed Cover Image + Soft Editorial Feather on Text Edge */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <Image
            src="/images/heritage-hesyra-hero-desktop.webp"
            alt={t("hesyRaTitle")}
            fill
            sizes="100vw"
            className={`object-cover object-center ${isRtl ? "scale-x-[-1]" : ""}`}
            priority
            loading="eager"
          />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? "bg-gradient-to-l from-[#FDF9EE]/92 via-[#FDF9EE]/55 via-30% to-transparent"
                : "bg-gradient-to-r from-[#FDF9EE]/92 via-[#FDF9EE]/55 via-30% to-transparent"
            }`}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-12 sm:pb-14 lg:py-16 flex flex-col lg:flex-row items-center">
          {/* Editorial Content — Framed Card on Mobile, Clean Floating Editorial Typography on Desktop */}
          <div className="relative z-10 w-full lg:w-[39%] xl:w-[37%] shrink-0 p-6 sm:p-8 lg:p-0 rounded-2xl lg:rounded-none bg-[#FDF9EE]/90 lg:bg-transparent border-2 lg:border-0 border-[#C8A232]/65 shadow-[0_14px_40px_rgba(149,89,4,0.12)] lg:shadow-none flex flex-col items-center text-center lg:items-start lg:text-start overflow-hidden lg:overflow-visible">
            {/* Inner Gold Frame & Pharaonic Lotus Corner Ornaments (Mobile only so Desktop image breathes) */}
            <div className="lg:hidden absolute inset-2 rounded-xl border border-[#C8A232]/35 pointer-events-none" />
            {[
              "top-2 left-2",
              "top-2 right-2 -scale-x-100",
              "bottom-2 left-2 -scale-y-100",
              "bottom-2 right-2 scale-[-1]",
            ].map((pos, idx) => (
              <svg
                key={idx}
                aria-hidden="true"
                viewBox="0 0 48 48"
                className={`lg:hidden absolute ${pos} w-8 h-8 sm:w-10 sm:h-10 pointer-events-none opacity-85`}
              >
                <defs>
                  <linearGradient id={`hero-lotus-${idx}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F6E29F" />
                    <stop offset="50%" stopColor="#DFBF57" />
                    <stop offset="100%" stopColor="#955904" />
                  </linearGradient>
                </defs>
                <path d="M 2,2 C 18,2 28,8 30,18 C 20,16 12,12 2,2 Z" fill={`url(#hero-lotus-${idx})`} />
                <path d="M 2,2 C 2,18 8,28 18,30 C 16,20 12,12 2,2 Z" fill={`url(#hero-lotus-${idx})`} />
                <path d="M 2,2 C 12,10 18,16 20,20 C 14,18 8,12 2,2 Z" fill="#F6E29F" opacity="0.7" />
              </svg>
            ))}

            {/* Scanned via QR Notification Banner */}
            {scannedHash && (
              <div className="relative z-10 mb-5 w-full p-3 rounded-2xl bg-[#DFBF57]/20 border border-[#C8A232] shadow-sm flex items-center justify-between gap-2.5 animate-fadeIn">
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
                  className="shrink-0 px-3 py-1 rounded-lg bg-[#955904] text-white text-[11px] font-bold hover:bg-[#7a4803] transition-colors cursor-pointer"
                >
                  {t("viewPlaqueBtn")}
                </button>
              </div>
            )}

            {/* Kicker Badge */}
            <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/95 shadow-xs mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#955904]" />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
                {t("badge")}
              </span>
            </div>

            {/* Main Serif Heading */}
            <h1 className="relative z-10 text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold font-display text-[#0F266A] leading-[1.18] mb-3">
              {t("heading")}
            </h1>

            {/* Golden Italic Subheading */}
            <p className="relative z-10 text-sm sm:text-base lg:text-lg font-display italic text-[#955904] mb-3.5 max-w-xl leading-relaxed">
              {t("subheading")}
            </p>

            {/* Editorial Description */}
            <p className="relative z-10 text-xs sm:text-sm md:text-[15px] text-[#2A3B56]/90 font-body leading-relaxed mb-7 max-w-lg">
              {t("desc")}
            </p>

            {/* Quick Jump Buttons */}
            <div className="relative z-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full sm:w-auto max-w-md sm:max-w-none">
              <button
                type="button"
                onClick={() => scrollToPlaque("hesy-ra")}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-xl bg-[#012052] hover:bg-[#022A6D] text-white font-bold text-[11px] sm:text-xs tracking-wider uppercase shadow-[0_8px_24px_rgba(1,32,82,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span className="truncate">{t("plaque1Tag")}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#DFBF57] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollToPlaque("royal-masterpiece")}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-xl bg-white/95 hover:bg-[#FAF1DD] border border-[#C8A232]/70 text-[#0F266A] font-bold text-[11px] sm:text-xs tracking-wider uppercase shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span className="truncate">{t("plaque2Tag")}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#955904] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Gold Divider */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C8A232]/65 to-transparent" />
    </section>
  );
}
