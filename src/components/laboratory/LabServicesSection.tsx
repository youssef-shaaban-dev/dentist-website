"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import {
  Scan,
  ShieldCheck,
  Layers,
  Wrench,
  Smile,
  Crown,
  CheckCircle2,
  Sparkles,
  Maximize2,
} from "lucide-react";

const SERVICE_ICONS = [
  Scan,
  Crown,
  Layers,
  ShieldCheck,
  Wrench,
  Smile,
  CheckCircle2,
];

const SERVICE_IMAGES = [
  "/laboratory-services/digital-restoration-preview.webp",
  "/laboratory-services/swiss-aesthetic-veneers.webp",
  "/laboratory-services/emax-multilayer-zirconia.webp",
  "/laboratory-services/high-strength-zirconia.webp",
  "/laboratory-services/titanium-bar-implants.webp",
  "/laboratory-services/flexible-removable-dentures.webp",
  "/laboratory-services/clear-aligners-planning.webp",
];

export function LabServicesSection() {
  const t = useTranslations("labPage");
  const { isRtl } = useLanguage();
  const [activeTab, setActiveTab] = useState<"dual" | "craft" | "result">("dual");

  return (
    <SplitSectionLayout
      waveVariant="B"
      parchmentContent={
        <div className="w-full max-w-xl p-4 sm:p-6 lg:p-0 rounded-3xl lg:rounded-none bg-[#FCFAF5]/95 lg:bg-transparent border border-[#C8A232]/35 lg:border-0 shadow-xl lg:shadow-none backdrop-blur-md lg:backdrop-blur-none">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/90 shadow-xs mb-4 w-fit mx-auto">
            <ShieldCheck className="w-3.5 h-3.5 text-[#955904]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
              {isRtl ? "خدمات المعمل الرقمي" : "OUR LAB SERVICES"}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-2 text-center">
            {t("servicesHeading")}
          </h2>
          <p className="text-xs sm:text-sm text-[#955904] font-mono mb-6 uppercase tracking-wider text-center">
            {isRtl ? "صنعت بدقة • صممت للتميز" : "Crafted with Precision. Designed for Excellence."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full text-start">
            {t.raw("services")?.map((service: { title: string; desc: string }, idx: number) => {
              const Icon = SERVICE_ICONS[idx] || CheckCircle2;
              const image = SERVICE_IMAGES[idx];
              const isLast = idx === 6;

              return (
                <div
                  key={idx}
                  className={`group rounded-2xl bg-white/95 border border-[#C8A232]/35 shadow-xs hover:border-[#DFBF57] hover:shadow-lg transition-all duration-300 overflow-hidden flex ${
                    isLast ? "sm:col-span-2 flex-col sm:flex-row" : "flex-col"
                  }`}
                >
                  {/* Photo Header */}
                  <div
                    className={`relative ${
                      isLast ? "h-36 sm:h-auto sm:w-48 md:w-52" : "h-32 sm:h-36 w-full"
                    } shrink-0 overflow-hidden bg-[#0A1128]`}
                  >
                    <Image
                      src={image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {/* Small floating icon badge */}
                    <div
                      className={`absolute top-2.5 ${
                        isRtl ? "right-2.5" : "left-2.5"
                      } w-7 h-7 rounded-lg bg-[#011638]/90 backdrop-blur-md border border-[#DFBF57]/50 flex items-center justify-center text-[#DFBF57] shadow-sm`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-3.5 sm:p-4 flex flex-col justify-center flex-1">
                    <h3 className="text-xs sm:text-sm font-bold font-display text-[#0F266A] mb-1 group-hover:text-[#955904] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#2A3B56]/85 font-body leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Interactive View Switcher Tabs */}
          <div className="flex items-center justify-center p-1 rounded-full bg-[#011638]/90 border border-[#DFBF57]/45 backdrop-blur-md mb-4 shadow-lg text-[11px] sm:text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveTab("dual")}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer font-bold ${
                activeTab === "dual"
                  ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                  : "text-[#FAF1DD]/80 hover:text-white"
              }`}
            >
              {isRtl ? "عرض الصورتين معاً" : "Dual Showcase"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("craft")}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer font-bold ${
                activeTab === "craft"
                  ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                  : "text-[#FAF1DD]/80 hover:text-white"
              }`}
            >
              {isRtl ? "صناعة العدسات" : "Veneer Craft"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("result")}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer font-bold ${
                activeTab === "result"
                  ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                  : "text-[#FAF1DD]/80 hover:text-white"
              }`}
            >
              {isRtl ? "الابتسامة النهائية" : "Smile Result"}
            </button>
          </div>

          {/* DUAL SHOWCASE MODE (Both Images Side by Side) */}
          {activeTab === "dual" && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full animate-fadeIn">
              {/* Card 1: Veneer Craftsmanship */}
              <div
                onClick={() => setActiveTab("craft")}
                className="relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0A1128] border-2 border-[#C8A232]/75 shadow-[0_12px_35px_rgba(1,32,82,0.65)] group cursor-pointer hover:border-[#DFBF57] transition-all duration-300"
              >
                <Image
                  src="/images/veneers/veneers-craft.webp"
                  alt="Swiss Ultra-Thin Veneers Craftsmanship"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020B1D]/95 via-transparent to-black/20" />
                <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-[#011638]/85 border border-[#DFBF57]/50 text-[10px] font-mono text-[#DFBF57] font-bold shadow-xs">
                  {isRtl ? "صناعة المعمل" : "Lab Craft"}
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2 rounded-xl bg-[#011638]/90 backdrop-blur-md border border-[#DFBF57]/40 text-center shadow-md">
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#DFBF57] leading-tight block">
                    {isRtl ? "عدسات فينير سويسرية" : "Swiss Ultra-Thin Veneers"}
                  </span>
                </div>
              </div>

              {/* Card 2: Clinical Smile Result */}
              <div
                onClick={() => setActiveTab("result")}
                className="relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0A1128] border-2 border-[#C8A232]/75 shadow-[0_12px_35px_rgba(1,32,82,0.65)] group cursor-pointer hover:border-[#DFBF57] transition-all duration-300"
              >
                <Image
                  src="/images/veneers/after.webp"
                  alt="Hollywood Smile Final Result"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020B1D]/95 via-transparent to-black/20" />
                <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-[#011638]/85 border border-[#DFBF57]/50 text-[10px] font-mono text-[#DFBF57] font-bold shadow-xs">
                  {isRtl ? "النتيجة السريرية" : "Final Result"}
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2 rounded-xl bg-[#011638]/90 backdrop-blur-md border border-[#DFBF57]/40 text-center shadow-md">
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#DFBF57] leading-tight block">
                    {isRtl ? "ابتسامة هوليوود طبيعية" : "Radiant Hollywood Smile"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* SINGLE LARGE CARD: VENEER CRAFT */}
          {activeTab === "craft" && (
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#0A1128] border-2 border-[#C8A232]/80 shadow-[0_16px_45px_rgba(1,32,82,0.65)] group animate-fadeIn">
              <Image
                src="/images/veneers/veneers-craft.webp"
                alt="Swiss Ultra-Thin Veneers Craftsmanship"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B1D]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#011638]/90 backdrop-blur-md border border-[#C8A232]/50 text-center shadow-lg">
                <span className="text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block">
                  {isRtl
                    ? "صناعة عدسات الفينير السويسرية • دقة ميكرونية فائقة بمعملنا"
                    : "Swiss Ultra-Thin Veneers Craftsmanship • In-House Micro-Precision"}
                </span>
              </div>
            </div>
          )}

          {/* SINGLE LARGE CARD: SMILE RESULT */}
          {activeTab === "result" && (
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#0A1128] border-2 border-[#C8A232]/80 shadow-[0_16px_45px_rgba(1,32,82,0.65)] group animate-fadeIn">
              <Image
                src="/images/veneers/after.webp"
                alt="Hollywood Smile Final Result"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020B1D]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#011638]/90 backdrop-blur-md border border-[#C8A232]/50 text-center shadow-lg">
                <span className="text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block">
                  {isRtl
                    ? "النتيجة السريرية النهائية • ابتسامة هوليوود ملكية متطابقة"
                    : "Final Clinical Transformation • Royal Hollywood Smile Perfection"}
                </span>
              </div>
            </div>
          )}

          {/* Bottom Luxury Caption Capsule */}
          <div className="mt-4 p-3 rounded-2xl bg-[#011638]/85 backdrop-blur-md border border-[#DFBF57]/35 text-center shadow-lg w-full">
            <span className="text-[11px] sm:text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block">
              {isRtl
                ? "عدسات لاصقة وفينير سويسري فائق الرقة • من دقة المعمل إلى كمال الابتسامة"
                : "Swiss Ultra-Thin Veneers & Contact Lenses • From Lab Precision to Smile Perfection"}
            </span>
          </div>
        </div>
      }
    />
  );
}
