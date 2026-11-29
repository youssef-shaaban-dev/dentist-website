"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import { Crown, Sparkles, CalendarCheck, Microscope, ArrowRight, ArrowLeft } from "lucide-react";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function HeritageCtaSection() {
  const t = useTranslations("heritagePage.cta");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <SplitSectionLayout
      waveVariant="B"
      mobileOrder="parchment-first"
      parchmentContent={
        <div className="w-full max-w-xl mx-auto flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#FCFAF5]/95 border border-[#C8A232]/35 shadow-xl backdrop-blur-md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C8A232]/60 bg-white/90 shadow-xs mb-4 w-fit mx-auto">
            <Crown className="w-3.5 h-3.5 text-[#955904] fill-[#955904]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
              MAGNIFICENT SMILE HERITAGE
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-3 text-center">
            {t("title")}
          </h2>

          <p className="text-xs sm:text-sm text-[#2A3B56]/85 font-body leading-relaxed max-w-xl mb-6 text-center">
            {t("desc")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Consultation Booking Button */}
            <Link
              href={`/${locale}/clinics#booking`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(200,162,50,0.35)] hover:shadow-[0_8px_30px_rgba(200,162,50,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-white" />
              <span>{t("btn")}</span>
              <ArrowIcon className="w-4 h-4 text-white" />
            </Link>

            {/* Direct VIP WhatsApp Button */}
            <a
              href={`https://wa.me/201033615059?text=${encodeURIComponent(
                isRtl
                  ? "مرحباً، أود الاستفسار وحجز استشارة بخصوص إرث حسي رع في عيادات Magnificent Smile."
                  : "Hello, I would like to book a consultation at Magnificent Smile Clinic."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#25D366] text-[#020B1D] hover:bg-[#20ba5a] hover:text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-sm transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>{isRtl ? "واتساب VIP" : "VIP WhatsApp"}</span>
            </a>
          </div>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Digital Lab & Technology Card */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#0c1a38] via-[#030E26] to-[#081b40] border-2 border-[#C8A232]/80 shadow-[0_16px_45px_rgba(1,32,82,0.65)] p-6 flex flex-col items-center justify-center text-center group">
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#DFBF57] pointer-events-none" />

            <div className="w-14 h-14 rounded-2xl bg-[#DFBF57]/15 border border-[#DFBF57]/50 text-[#DFBF57] flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <Microscope className="w-7 h-7 text-[#DFBF57]" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-2">
              {isRtl ? "المعمل الرقمي السويسري" : "Swiss Digital Dental Lab"}
            </h3>

            <p className="text-xs text-[#FAF1DD]/80 font-body max-w-xs mb-5 leading-relaxed">
              {isRtl
                ? "امتداد لإرث حسي رع بتقنيات الروبوتات خماسية المحاور 5-Axis الأحدث عالمياً."
                : "The modern continuation of Hesy-Ra with world-leading 5-Axis robotic precision."}
            </p>

            <Link
              href={`/${locale}/laboratory`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#DFBF57]/50 text-white font-bold text-xs uppercase tracking-wider transition-all"
            >
              <span>{t("labBtn")}</span>
              <ArrowIcon className="w-3.5 h-3.5 text-[#DFBF57]" />
            </Link>
          </div>
        </div>
      }
    />
  );
}
