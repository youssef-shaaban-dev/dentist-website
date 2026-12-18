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
      className="relative w-full bg-[#FDF9EE] overflow-hidden z-20 pt-16 sm:pt-20"
    >
      {/* Mobile Top Panoramic Banner (< lg) — matches Our-Heritage-Mobile.html */}
      <div className="lg:hidden relative w-full bg-[#FAF1DC]">
        <div className="relative w-full h-[clamp(200px,58vw,320px)] overflow-hidden">
          <Image
            src="/images/heritage-hesyra-hero.webp"
            alt={t("hesyRaTitle")}
            fill
            sizes="100vw"
            className={`object-cover object-[86%_center] ${isRtl ? "scale-x-[-1]" : ""}`}
            priority
            loading="eager"
          />
        </div>
      </div>

      {/* Desktop Full-Bleed Cover Hero (>= lg) + Mobile Editorial Intro (< lg) */}
      <div className="relative w-full lg:min-h-[600px] xl:min-h-[650px] flex items-center bg-[#FDF9EE] overflow-hidden">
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
                ? "bg-gradient-to-l from-[#FDF9EE]/95 via-[#FDF9EE]/65 via-35% to-transparent"
                : "bg-gradient-to-r from-[#FDF9EE]/95 via-[#FDF9EE]/65 via-35% to-transparent"
            }`}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-7 pb-10 lg:py-20 flex flex-col lg:flex-row items-center">
          <div className="w-full max-w-[520px] lg:max-w-[540px] mx-auto lg:mx-0 flex flex-col items-center text-center lg:items-start lg:text-start">
            {/* Scanned via QR Notification Banner */}
            {scannedHash && (
              <div className="mb-5 w-full p-3 rounded-xl bg-[#DFBF57]/20 border border-[#C8A232] shadow-sm flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-start">
                  <div className="w-7 h-7 rounded-lg bg-[#955904] text-white flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-body text-[#0a234a] font-bold">
                    {tBanner("scannedBadge")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection(scannedHash.replace("#", ""))}
                  className="shrink-0 px-3 py-1 rounded-lg bg-[#0a234a] text-[#ffe0a0] text-[11px] font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {t("viewPlaqueBtn")}
                </button>
              </div>
            )}

            {/* Main Gold Display Title */}
            <h1 className="font-serif text-[clamp(42px,11vw,68px)] leading-[1.12] tracking-[-0.02em] font-normal bg-gradient-to-b from-[#70460b] via-[#ac7724] to-[#76470e] bg-clip-text text-transparent mb-1">
              {t("pageTitle")}
            </h1>

            {/* Italic Question Subtitle */}
            <p className="font-serif italic text-[clamp(20px,5vw,28px)] text-[#0a234a] mb-4">
              {t("question")}
            </p>

            {/* Lead Question */}
            <p className="font-serif text-base sm:text-[17px] leading-[1.55] text-[#0a234a]/90 max-w-md mb-7">
              {t("lead")}
            </p>

            {/* Action Buttons: HIS STORY ↓ & OUR CRAFT ↓ */}
            <div className="w-full flex items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("his-story")}
                className="w-[46%] sm:w-auto sm:min-w-[180px] px-5 py-4 bg-[#0a234a] text-[#ffe0a0] border border-[#0a234a] text-[11px] font-sans font-semibold tracking-[1.7px] uppercase hover:bg-[#103063] transition-colors cursor-pointer"
              >
                {t("hisStoryBtn")} &nbsp; ↓
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("hesy-ra")}
                className="w-[46%] sm:w-auto sm:min-w-[180px] px-5 py-4 bg-white/85 lg:bg-white/95 text-[#0a234a] border border-[#b68d50] text-[11px] font-sans font-semibold tracking-[1.7px] uppercase hover:bg-[#FAF1DC] transition-colors cursor-pointer"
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
