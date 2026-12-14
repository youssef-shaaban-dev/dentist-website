"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import {
  Plane,
  EyeOff,
  Smartphone,
  Unlock,
  Smile,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  X,
} from "lucide-react";

export function AlignersAdvantagesSection() {
  const t = useTranslations("alignersPage");
  const { isRtl } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const benefitIcons = [
    Plane,
    EyeOff,
    Smartphone,
    Unlock,
    Smile,
    ShieldCheck,
  ];

  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  return (
    <>
      <SplitSectionLayout
        waveVariant="B"
        parchmentContent={
          <div className="w-full max-w-xl px-4 py-6 sm:py-8 lg:p-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/90 shadow-xs mb-4 w-fit">
              <ShieldCheck className="w-3.5 h-3.5 text-[#955904]" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
                {isRtl ? "مميزات التقويم الشفاف" : "OUR ALIGNERS ADVANTAGES"}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-6">
              {t("benefitsHeading")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {t.raw("benefits")?.map((b: { title: string; caption: string }, idx: number) => {
                const Icon = benefitIcons[idx] || CheckCircle2;
                return (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-2xl bg-white/95 border border-[#C8A232]/35 shadow-xs flex items-start gap-3.5 hover:border-[#DFBF57] transition-all"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF1DD] border border-[#C8A232]/45 flex items-center justify-center text-[#955904] shrink-0 mt-0.5 shadow-2xs">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold font-display text-[#0F266A] mb-1">
                        {b.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#2A3B56]/85 font-body leading-relaxed">
                        {b.caption}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        }
        royalBlueContent={
          <div className="w-full max-w-xl rounded-3xl overflow-hidden bg-[#020B1D] border-2 border-[#C8A232]/70 shadow-[0_16px_45px_rgba(1,32,82,0.65)] mx-auto">
            <div
              onClick={() => setIsExpanded(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsExpanded(true);
                }
              }}
              aria-label={isRtl ? "تكبير الفيديو" : "Expand video"}
              className="group relative w-full aspect-video bg-[#0A1128] cursor-pointer"
            >
              <video
                src="/videos/crystal.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(true);
                }}
                className="absolute bottom-3 end-3 flex items-center gap-1.5 rounded-xl bg-[#020B1D]/90 hover:bg-[#020B1D] text-[#DFBF57] border border-[#C8A232]/60 px-3 py-1.5 text-xs font-mono font-bold shadow-lg transition group-hover:scale-105 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isRtl ? "تكبير" : "Expand"}</span>
              </button>
            </div>

            <div className="p-3.5 bg-[#020B1D] border-t border-[#C8A232]/40 text-center">
              <span className="text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase">
                {isRtl
                  ? "تقويم غير مرئي بالكامل • حرية وراحة يومية"
                  : "Virtually Invisible • Effortless Daily Living"}
              </span>
            </div>
          </div>
        }
      />

      {isExpanded && (
        <div
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#020B1D] border-2 border-[#C8A232] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#020B1D] border-b border-[#C8A232]/40">
              <span className="text-xs sm:text-sm font-mono font-bold text-[#DFBF57]">
                {isRtl
                  ? "تقويم غير مرئي بالكامل • حرية وراحة يومية"
                  : "Virtually Invisible • Effortless Daily Living"}
              </span>

              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label={isRtl ? "إغلاق الفيديو" : "Close video"}
                className="inline-flex items-center gap-1 rounded-lg bg-[#0A1128] hover:bg-[#C8A232] text-[#DFBF57] hover:text-[#020B1D] border border-[#C8A232]/60 px-3 py-1 text-xs font-bold transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{isRtl ? "إغلاق" : "Close"}</span>
              </button>
            </div>

            <div className="w-full aspect-video flex items-center justify-center bg-black">
              <video
                src="/videos/crystal.mp4"
                controls
                autoPlay
                loop
                playsInline
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}