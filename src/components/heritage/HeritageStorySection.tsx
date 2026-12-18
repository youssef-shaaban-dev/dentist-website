"use client";

import React from "react";
import { useTranslations } from "next-intl";

export function HeritageStorySection() {
  const t = useTranslations("heritagePage.hisStory");
  const paragraphs = (t.raw("paragraphs") as string[]) ?? [];

  return (
    <section
      id="his-story"
      className="relative w-full bg-[#FAF1DC]/60 border-t border-[#d4ba8e]/70 py-12 sm:py-16 px-4 sm:px-8 scroll-mt-20"
    >
      {/* Double Metallic Gold Framed Parchment Card */}
      <div className="relative max-w-5xl mx-auto p-[2px] bg-gradient-to-br from-[#F6E29F] via-[#C8A232] to-[#955904]/70 shadow-[0_18px_50px_rgba(10,35,74,0.08)]">
        <div className="relative w-full bg-[#FDF9EE] px-6 py-10 sm:px-12 sm:py-14 overflow-hidden">
          {/* Inner Thin Gold Frame */}
          <div className="absolute inset-2 sm:inset-3 border border-[#C8A232]/45 pointer-events-none" />

          {/* Metallic Pharaonic Lotus Corner Fans */}
          {[
            "top-2 left-2 sm:top-3 sm:left-3",
            "top-2 right-2 sm:top-3 sm:right-3 -scale-x-100",
            "bottom-2 left-2 sm:bottom-3 sm:left-3 -scale-y-100",
            "bottom-2 right-2 sm:bottom-3 sm:right-3 scale-[-1]",
          ].map((pos, idx) => (
            <svg
              key={idx}
              aria-hidden="true"
              viewBox="0 0 64 64"
              className={`absolute ${pos} w-9 h-9 sm:w-12 sm:h-12 pointer-events-none opacity-85`}
            >
              <defs>
                <linearGradient
                  id={`story-lotus-${idx}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFF2B2" />
                  <stop offset="45%" stopColor="#DFBF57" />
                  <stop offset="100%" stopColor="#8C5D11" />
                </linearGradient>
              </defs>
              <path
                d="M 0,0 C 24,0 38,9 41,24 C 26,21 15,14 0,0 Z"
                fill={`url(#story-lotus-${idx})`}
              />
              <path
                d="M 0,0 C 0,24 9,38 24,41 C 21,26 14,15 0,0 Z"
                fill={`url(#story-lotus-${idx})`}
              />
              <path
                d="M 0,0 C 15,12 24,20 27,27 C 19,24 11,15 0,0 Z"
                fill="#FFF5C8"
                opacity="0.78"
              />
            </svg>
          ))}

          {/* Header */}
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            {/* Tilted Pharaonic Lotus Crest */}
            <div className="flex justify-center mb-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 44"
                className="w-10 h-7 text-[#92601a]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M12 18 C20 15 28 16 34 21 C26 24 18 22 12 18 Z"
                  fill="#DFBF57"
                  fillOpacity="0.28"
                />
                <path d="M15 10 C23 11 30 14 35 20" />
                <path d="M14 26 C22 26 29 24 35 21" />
                <path d="M18 14 L29 19 M18 22 L29 20" />
                <path d="M35 21 C43 21 48 25 47 32" strokeWidth="2.2" />
              </svg>
            </div>

            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 sm:w-12 h-px bg-[#be975e]" />
              <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[2.4px] uppercase text-[#885713]">
                {t("eyebrow")}
              </span>
              <span className="w-8 sm:w-12 h-px bg-[#be975e]" />
            </div>

            <h2 className="font-serif text-[clamp(26px,4.5vw,42px)] leading-[1.18] tracking-[-0.015em] text-[#0a234a] mb-5">
              <span>{t("headingPart1")} </span>
              <span className="italic text-[#92601a] block sm:inline">
                {t("headingPart2")}
              </span>
            </h2>

            <div className="mx-auto w-24 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8A232] to-transparent" />
          </div>

          {/* Balanced 2-Column Editorial Narrative (Exact User Content Only) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-start font-serif text-base sm:text-[17px] leading-[1.8] text-[#0a234a]/90 text-start">
            {/* Column 1: Ancient Origin */}
            <div className="space-y-5">
              {paragraphs[0] && (
                <p className="border-s-2 border-[#C8A232]/75 ps-4 sm:ps-5 text-[#0a234a] font-medium">
                  {paragraphs[0]}
                </p>
              )}
              {paragraphs[1] && <p>{paragraphs[1]}</p>}
            </div>

            {/* Column 2: Living Legacy */}
            <div className="space-y-5 md:border-s md:border-[#d4ba8e]/65 md:ps-10">
              {paragraphs[2] && <p>{paragraphs[2]}</p>}
              {paragraphs[3] && (
                <p className="pt-4 border-t border-[#d4ba8e]/60 text-[#0a234a] italic">
                  {paragraphs[3]}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
