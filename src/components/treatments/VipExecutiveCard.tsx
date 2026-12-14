"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Crown,
  Clock,
  Users,
  Phone,
} from "lucide-react";

interface VipExecutiveCardProps {
  isRtl: boolean;
  locale: string;
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function VipExecutiveCard({ isRtl, locale }: VipExecutiveCardProps) {
  const t = useTranslations("treatmentsPage");
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="mb-12 rounded-3xl bg-gradient-to-br from-[#020B1D] via-[#051538] to-[#0A255C] border-2 border-[#DFBF57] shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(223,191,87,0.22)] p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-xl group hover:border-[#F6E29F] transition-all duration-500">
      {/* Ambient Background Glows */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#DFBF57]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#0F266A]/40 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-8 lg:gap-10">
        {/* Large Top Visual Showcase */}
        <div className="w-full max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden bg-[#020B1D] border-2 border-gold-bright/80 shadow-2xl">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#0A1128]">
              <Image
                src="/images/vip-service.png"
                alt={t("vipService.title")}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            {/* Express Caption Below Image */}
            <div className="p-2.5 sm:p-3 bg-[#020B1D] border-t border-[#DFBF57]/40 text-center">
              <span className="text-xs sm:text-sm font-mono font-bold text-[#DFBF57] flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFBF57]" />
                <span>{t("vipService.tag")}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Content & VIP Pillars Below Image */}
        <div className="w-full max-w-4xl mx-auto flex flex-col justify-between">
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-mono font-black text-xs shadow-md">
              <Crown className="w-4 h-4 fill-[#020B1D]" />
              <span>{t("vipService.badge")}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#012052]/90 border border-[#DFBF57]/60 text-[#DFBF57] font-mono font-bold text-xs shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DFBF57]" />
              <span>{t("vipService.availability")}</span>
            </div>
          </div>

          {/* Headline */}
          <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold font-display text-white mb-2 leading-tight">
            {t("vipService.title")}
          </h3>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#FAF1DD]/85 font-body leading-relaxed mb-6 max-w-3xl">
            {t("vipService.subtitle")}
          </p>

          {/* VIP Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-6">
            {/* Pillar 1: Multidisciplinary Team */}
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-[#DFBF57]/30 hover:border-[#DFBF57] transition-all backdrop-blur-xs flex flex-col justify-between group/pillar">
              <div className="w-8 h-8 rounded-xl bg-[#DFBF57]/15 border border-[#DFBF57]/40 flex items-center justify-center mb-2.5 text-[#DFBF57] group-hover/pillar:scale-110 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold font-display text-white mb-1 group-hover/pillar:text-[#DFBF57] transition-colors">
                {t("vipService.features.team.title")}
              </h4>
              <p className="text-[11px] sm:text-xs text-[#FAF1DD]/70 font-body leading-relaxed">
                {t("vipService.features.team.desc")}
              </p>
            </div>

            {/* Pillar 2: Prosthetics in 24 Hours */}
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-[#DFBF57]/30 hover:border-[#DFBF57] transition-all backdrop-blur-xs flex flex-col justify-between group/pillar">
              <div className="w-8 h-8 rounded-xl bg-[#DFBF57]/15 border border-[#DFBF57]/40 flex items-center justify-center mb-2.5 text-[#DFBF57] group-hover/pillar:scale-110 transition-transform">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold font-display text-white mb-1 group-hover/pillar:text-[#DFBF57] transition-colors">
                {t("vipService.features.speed.title")}
              </h4>
              <p className="text-[11px] sm:text-xs text-[#FAF1DD]/70 font-body leading-relaxed">
                {t("vipService.features.speed.desc")}
              </p>
            </div>
          </div>

          {/* Actions Row */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DFBF57]/25">
            {/* Form Booking Link */}
            <Link
              href={`/${locale}/clinics?treatment=vip#booking`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_25px_rgba(223,191,87,0.4)] hover:shadow-[0_6px_35px_rgba(223,191,87,0.6)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              <Crown className="w-4 h-4 fill-[#020B1D]" />
              <span>{t("vipService.cta")}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={`https://wa.me/201033615059?text=${encodeURIComponent(
                isRtl
                  ? "مرحباً، أود الاستفسار وحجز خدمة كبار الشخصيات VIP الفاخرة في عيادات Magnificent Smile."
                  : "Hello, I would like to inquire about and book the VIP Executive Experience at Magnificent Smile Clinic."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-green-700 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_35px_rgba(37,211,102,0.65)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
              <span>{isRtl ? "واتساب " : " WhatsApp"}</span>
            </a>

            {/* Direct Phone Call Button */}
            <a
              href="tel:+201033615059"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#DFBF57]/50 text-[#DFBF57] hover:text-white font-mono text-xs sm:text-sm font-bold transition-all shadow-xs"
              dir="ltr"
              title={isRtl ? "اتصال مباشر بخدمة VIP" : "Direct Call to VIP Service"}
            >
              <Phone className="w-3.5 h-3.5 text-[#DFBF57]" />
              <span>01033615059</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}