"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  LotusCornerOrnaments,
  TiltedLotusCrest,
} from "@/components/ui/LotusOrnaments";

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
          <div className="absolute inset-2 sm:inset-3 border border-[#C8A232]/45 pointer-events-none" />

          <LotusCornerOrnaments idPrefix="story" />

          {/* Header */}
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <div className="flex justify-center mb-3">
              <TiltedLotusCrest className="w-10 h-7 text-[#92601a]" />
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

          {/* Balanced 2-Column Editorial Narrative */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-12 items-start font-serif text-base sm:text-[17px] leading-[1.8] text-[#0a234a]/90 text-start">
            <div className="space-y-5">
              {paragraphs[0] && (
                <p className="border-s-2 border-[#C8A232]/75 ps-4 sm:ps-5 text-[#0a234a] font-medium">
                  {paragraphs[0]}
                </p>
              )}
              {paragraphs[1] && <p>{paragraphs[1]}</p>}
            </div>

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
