"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export function HeritageCtaSection() {
  const t = useTranslations("heritagePage.cta");

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0A2558] via-[#061A42] to-[#041538] py-10 sm:py-14 px-6 text-center text-[#fff7df]">
      {/* Concentric Sweeping Gold Bowl Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="cta-gold-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F6E29F" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#C8A232" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F6E29F" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Subtle concentric wave texture lines in the lower bowl */}
        {[1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M -60,${150 + i * 18} Q 720,${400 + i * 18} 1500,${150 + i * 18}`}
            fill="none"
            stroke="#1D438A"
            strokeWidth="1"
            strokeOpacity={0.45 - i * 0.06}
          />
        ))}

        {/* Two crisp primary metallic gold arcs */}
        <path
          d="M -40,120 Q 720,380 1480,120"
          fill="none"
          stroke="url(#cta-gold-arc)"
          strokeWidth="1.5"
        />
        <path
          d="M -40,142 Q 720,398 1480,142"
          fill="none"
          stroke="url(#cta-gold-arc)"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Centered Circular Emblem */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-4 rounded-full overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
          <Image
            src="/logo.webp"
            alt="Magnificent Smile Group"
            fill
            sizes="112px"
            className="object-contain"
          />
        </div>

        {/* Brand Label */}
        <small className="block text-[10px] sm:text-[11px] font-sans font-medium tracking-[3.2px] uppercase text-[#FAF1DD]/90 mb-2">
          MAGNIFICENT SMILE GROUP
        </small>

        {/* Rich Metallic Gold Italic Slogan */}
        <h2
          className="font-serif italic text-[clamp(24px,4vw,40px)] leading-[1.2] mb-5 bg-gradient-to-b from-[#FFF3BA] via-[#E2BD52] to-[#B07E20] bg-clip-text text-transparent"
          style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.35))" }}
        >
          <span>{t("sloganPart1")}</span>{" "}
          <span className="block sm:inline">{t("sloganPart2")}</span>
        </h2>

        {/* Back to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="text-[11px] font-sans font-semibold tracking-[2px] uppercase text-[#ffdc95]/85 hover:text-white transition-colors cursor-pointer py-1.5 px-4"
        >
          {t("backToTop")} ↑
        </button>
      </div>
    </section>
  );
}
