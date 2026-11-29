"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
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
    <section className="relative w-full py-16 lg:py-24 overflow-hidden bg-gradient-to-b from-[#020B1D] via-[#051538] to-[#020B1D] text-white border-t border-[#DFBF57]/30">
      {/* Background Gold Ambient Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#DFBF57]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#012052]/90 border border-[#DFBF57]/60 text-[#DFBF57] font-mono text-xs font-bold tracking-widest uppercase mb-5 shadow-md">
          <Crown className="w-3.5 h-3.5 fill-[#DFBF57]" />
          <span>MAGNIFICENT SMILE HERITAGE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-4 tracking-tight leading-tight">
          {t("title")}
        </h2>

        <p className="text-xs sm:text-sm text-[#FAF1DD]/80 font-body max-w-2xl mx-auto leading-relaxed mb-8">
          {t("desc")}
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          {/* Booking CTA */}
          <Link
            href={`/${locale}/clinics#booking`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_25px_rgba(223,191,87,0.4)] hover:shadow-[0_6px_35px_rgba(223,191,87,0.6)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-[#020B1D]" />
            <span>{t("btn")}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>

          {/* Dental Lab CTA */}
          <Link
            href={`/${locale}/laboratory`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-[#DFBF57]/50 text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-xs"
          >
            <Microscope className="w-4 h-4 text-[#DFBF57]" />
            <span>{t("labBtn")}</span>
          </Link>

          {/* VIP WhatsApp Direct */}
          <a
            href={`https://wa.me/201033615059?text=${encodeURIComponent(
              isRtl
                ? "مرحباً، أود الاستفسار وحجز استشارة بخصوص إرث حسي رع في عيادات Magnificent Smile."
                : "Hello, I would like to inquire about the Heritage of Hesy-Ra and book a consultation at Magnificent Smile."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] text-[#020B1D] hover:text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:bg-[#20ba5a] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
            <span>{isRtl ? "واتساب VIP: 01033615059" : "VIP WhatsApp: 01033615059"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
