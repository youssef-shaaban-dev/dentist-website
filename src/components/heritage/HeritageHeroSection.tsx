"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { Crown, Sparkles, QrCode, ArrowDown, Scroll } from "lucide-react";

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
    <section className="relative w-full pt-16 pb-16 lg:pt-24 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#020B1D] via-[#051333] to-[#020B1D] text-white">
      {/* Ambient Pharaoh Gold Halo Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#DFBF57]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0F266A]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#955904]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Hieroglyphic Watermark Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none text-[32px] tracking-[24px] leading-relaxed text-[#DFBF57] overflow-hidden">
        𓃀𓄿𓎛𓂧𓍿 𓄿𓃀𓏏𓎡𓄿𓂋𓄿𓏏 𓄿𓃭𓏏𓎡𓈖𓅱𓃭𓅱𓎼𓇌𓄿 𓄿𓃭𓏏𓃀𓇌𓏏 𓄿𓅓𓏏𓂧𓄿𓂧 𓄿𓃭𓇋𓂋𓍿 𓇌𓃀𓂧𓄿 𓉔𓈖𓄿 𓈖𓎛𓈖 𓄿𓎛𓆑𓄿𓂧 𓎛𓋴𓇌 𓂋𓂝
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Scanned via QR Banner (If user opened with #hesy-ra or #royal-masterpiece) */}
        {scannedHash && (
          <div className="mb-8 mx-auto max-w-2xl p-3.5 rounded-2xl bg-gradient-to-r from-[#DFBF57]/20 via-[#DFBF57]/10 to-transparent border-2 border-[#DFBF57] shadow-[0_0_30px_rgba(223,191,87,0.35)] backdrop-blur-md flex items-center justify-between gap-3 animate-fadeIn">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#DFBF57] text-[#020B1D] flex items-center justify-center shrink-0 shadow-md">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase block">
                  {tBanner("scannedBadge")}
                </span>
                <p className="text-xs text-[#FAF1DD]/90 font-body">
                  {tBanner("scannedHint")}
                </p>
              </div>
            </div>
            <button
              onClick={() => scrollToPlaque(scannedHash.replace("#", ""))}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-[#DFBF57] text-[#020B1D] text-xs font-bold hover:bg-[#F6E29F] transition-colors cursor-pointer"
            >
              {isRtl ? "الانتقال للوحة ↓" : "View Plaque ↓"}
            </button>
          </div>
        )}

        {/* Centerpiece Crest & Badges */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Authentic Clinic Emblem (Hesy-Ra Cartouche) */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-5 group">
            <div className="absolute inset-0 bg-[#DFBF57]/25 rounded-full blur-xl group-hover:scale-125 transition-transform duration-700" />
            <div className="relative w-full h-full rounded-2xl p-2 bg-[#020B1D]/80 border-2 border-[#DFBF57]/80 shadow-[0_8px_30px_rgba(223,191,87,0.35)] flex items-center justify-center backdrop-blur-md">
              <Image
                src="/logo-emblem.png"
                alt="Hesy-Ra Emblem - Magnificent Smile"
                width={80}
                height={80}
                className="object-contain drop-shadow-[0_2px_12px_rgba(223,191,87,0.7)]"
                priority
              />
            </div>
          </div>

          {/* Timeline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#012052]/90 border border-[#DFBF57]/70 text-[#DFBF57] font-mono text-xs font-bold tracking-widest uppercase mb-4 shadow-lg backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#DFBF57]" />
            <span>{t("badge")}</span>
          </div>

          {/* Majestic Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display text-white tracking-tight mb-4 leading-tight">
            <span className="bg-gradient-to-r from-white via-[#FAF1DD] to-[#DFBF57] bg-clip-text text-transparent">
              {t("heading")}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl font-bold font-display text-[#DFBF57] mb-4 max-w-2xl leading-snug">
            {t("subheading")}
          </p>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#FAF1DD]/80 font-body leading-relaxed max-w-2xl mb-8">
            {t("desc")}
          </p>

          {/* Quick Jump Wall Plaque Cards */}
          <div className="w-full max-w-2xl">
            <p className="text-xs font-mono font-bold text-[#DFBF57]/90 uppercase tracking-widest mb-3">
              {t("quickJumpLabel")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Plaque 1 Trigger */}
              <button
                type="button"
                onClick={() => scrollToPlaque("hesy-ra")}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border-2 border-[#DFBF57]/40 hover:border-[#DFBF57] transition-all duration-300 shadow-lg text-start flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFBF57]/15 border border-[#DFBF57]/40 text-[#DFBF57] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Scroll className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#DFBF57] font-bold block">
                      {isRtl ? "اللوحة الأولى (سقارة)" : "Wall Plaque I (Saqqara)"}
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-display text-white group-hover:text-[#DFBF57] transition-colors">
                      {t("plaque1Btn")}
                    </span>
                  </div>
                </div>
                <ArrowDown className="w-4 h-4 text-[#DFBF57] group-hover:translate-y-1 transition-transform" />
              </button>

              {/* Plaque 2 Trigger */}
              <button
                type="button"
                onClick={() => scrollToPlaque("royal-masterpiece")}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border-2 border-[#DFBF57]/40 hover:border-[#DFBF57] transition-all duration-300 shadow-lg text-start flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFBF57]/15 border border-[#DFBF57]/40 text-[#DFBF57] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#DFBF57] font-bold block">
                      {isRtl ? "اللوحة الثانية (الفلسفة)" : "Wall Plaque II (Philosophy)"}
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-display text-white group-hover:text-[#DFBF57] transition-colors">
                      {t("plaque2Btn")}
                    </span>
                  </div>
                </div>
                <ArrowDown className="w-4 h-4 text-[#DFBF57] group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
