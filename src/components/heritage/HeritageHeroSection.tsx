"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { QrCode } from "lucide-react";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

const getScannedHashSnapshot = () => {
  const hash = window.location.hash;
  return hash === "#hesy-ra" || hash === "#royal-masterpiece" ? hash : null;
};

const getServerHashSnapshot = () => null;

export function HeritageHeroSection() {
  const t = useTranslations("heritagePage.hero");
  const tBanner = useTranslations("heritagePage.qrBanner");
  const { isRtl } = useLanguage();
  const scannedHash = useSyncExternalStore(
    subscribeHash,
    getScannedHashSnapshot,
    getServerHashSnapshot
  );

  const scrollToSection = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      id="top"
      className="relative w-full bg-[#06183E] overflow-hidden z-20 pt-16 sm:pt-20"
    >
      {/* Mobile Top Panoramic Banner (< lg) */}
      <div className="lg:hidden relative w-full bg-[#06183E]">
        <div className="relative w-full h-[clamp(220px,62vw,340px)] overflow-hidden">
          <Image
            src="/images/heritage-hesyra-hero-royal.webp"
            alt={t("hesyRaTitle")}
            fill
            sizes="100vw"
            className={`object-cover object-[80%_25%] ${
              isRtl ? "scale-x-[-1]" : ""
            }`}
            priority
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06183E] to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Desktop Full-Bleed Royal Cover Hero (>= lg) + Mobile Editorial Intro (< lg) */}
      <div className="relative w-full lg:min-h-[610px] xl:min-h-[670px] flex items-center bg-gradient-to-b from-[#06183E] via-[#092356] to-[#05153A] lg:bg-none overflow-hidden">
        {/* Desktop Full-Bleed Cover Image + Subtle Edge Feather */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <Image
            src="/images/heritage-hesyra-hero-royal.webp"
            alt={t("hesyRaTitle")}
            fill
            sizes="100vw"
            className={`object-cover object-center ${
              isRtl ? "scale-x-[-1]" : ""
            }`}
            priority
            loading="eager"
          />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? "bg-gradient-to-l from-[#041335]/70 via-[#061A44]/25 via-42% to-transparent"
                : "bg-gradient-to-r from-[#041335]/70 via-[#061A44]/25 via-42% to-transparent"
            }`}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-3 pb-12 lg:py-20 flex flex-col lg:flex-row items-center">
          <div className="w-full max-w-[520px] lg:max-w-[560px] mx-auto lg:mx-0 flex flex-col items-center text-center lg:items-start lg:text-start">
            {/* Scanned via QR Notification Banner */}
            {scannedHash && (
              <div className="mb-5 w-full p-3 rounded-xl bg-[#0A2558]/90 border border-[#DFBF57]/70 shadow-lg flex items-center justify-between gap-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-start">
                  <div className="w-7 h-7 rounded-lg bg-[#DFBF57] text-[#06183E] flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-body text-[#FAF1DD] font-bold">
                    {tBanner("scannedBadge")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection(scannedHash.replace("#", ""))}
                  className="shrink-0 px-3 py-1 rounded-lg bg-[#DFBF57] text-[#06183E] text-[11px] font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {t("viewPlaqueBtn")}
                </button>
              </div>
            )}

            {/* Top Pharaonic Lotus Crest with Side Hairlines */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-3 mb-2 w-full max-w-[300px] lg:max-w-[340px]">
              <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#DFBF57]/80" />
              <svg
                aria-hidden="true"
                viewBox="0 0 40 28"
                className="w-9 h-7 text-[#F6E29F] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M20 4 C16 10 15 16 20 22 C25 16 24 10 20 4 Z"
                  fill="#DFBF57"
                  fillOpacity="0.35"
                />
                <path d="M20 22 C13 19 9 13 8 7 C13 9 17 14 20 22 Z" />
                <path d="M20 22 C27 19 31 13 32 7 C27 9 23 14 20 22 Z" />
                <path d="M12 24 L28 24" />
              </svg>
              <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#DFBF57]/80" />
            </div>

            {/* Metallic Gold Display Title */}
            <h1
              className="font-serif text-[clamp(44px,11vw,74px)] leading-[1.08] tracking-[-0.02em] font-semibold bg-gradient-to-b from-[#FFF6C4] via-[#E4C158] to-[#9B6B14] bg-clip-text text-transparent mb-2"
              style={{
                filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.55))",
              }}
            >
              {t("pageTitle")}
            </h1>

            {/* White Italic Question Subtitle */}
            <p
              className="font-serif italic text-[clamp(22px,5vw,32px)] text-white mb-4"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.55)" }}
            >
              {t("question")}
            </p>

            {/* Lead Question */}
            <p className="font-serif text-base sm:text-[18px] leading-[1.55] text-[#FAF1DD]/90 max-w-md mb-8">
              {t("lead")}
            </p>

            {/* Two Action Buttons: HIS STORY ↓ & OUR CRAFT ↓ */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("his-story")}
                className="w-full sm:w-auto sm:min-w-[200px] px-7 py-4 bg-gradient-to-b from-[#F0D57E] via-[#D6AF43] to-[#AC801D] text-[#081A3E] border border-[#FFF1B8]/70 text-xs sm:text-[13px] font-serif font-bold tracking-[1.2px] uppercase shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:brightness-105 transition-all cursor-pointer"
              >
                {t("hisStoryBtn")} &nbsp; ↓
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("hesy-ra")}
                className="w-full sm:w-auto sm:min-w-[200px] px-7 py-4 bg-[#06183E]/75 backdrop-blur-sm text-[#F6E29F] border border-[#DFBF57]/75 text-xs sm:text-[13px] font-serif font-bold tracking-[1.2px] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:bg-[#0B265C] transition-all cursor-pointer"
              >
                {t("ourCraftBtn")} &nbsp; ↓
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
