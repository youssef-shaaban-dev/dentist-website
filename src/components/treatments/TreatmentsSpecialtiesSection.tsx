"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { VipExecutiveCard } from "./VipExecutiveCard";
import {
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

interface TreatmentItem {
  id: string;
  titleKey: string;
  descKey: string;
  image: string;
  hasAlignersLink?: boolean;
}

export function TreatmentsSpecialtiesSection() {
  const t = useTranslations("treatmentsPage");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const treatments: TreatmentItem[] = [
    {
      id: "smile-design",
      titleKey: "cards.0.title",
      descKey: "cards.0.desc",
      image: "/images/treatments/smile-design.png",
    },
    {
      id: "orthodontics",
      titleKey: "cards.2.title",
      descKey: "cards.2.desc",
      image: "/images/treatments/orthodontics.png",
      hasAlignersLink: true,
    },
    {
      id: "implants",
      titleKey: "cards.1.title",
      descKey: "cards.1.desc",
      image: "/images/treatments/dental-implants.png",
    },
    {
      id: "pediatric",
      titleKey: "cards.6.title",
      descKey: "cards.6.desc",
      image: "/images/treatments/pediatric.png",
    },
    {
      id: "crowns",
      titleKey: "cards.3.title",
      descKey: "cards.3.desc",
      image: "/images/treatments/crown-and-bridge.png",
    },
    {
      id: "root-canal",
      titleKey: "cards.4.title",
      descKey: "cards.4.desc",
      image: "/images/treatments/root-canal.png",
    },
    {
      id: "gum-care",
      titleKey: "cards.5.title",
      descKey: "cards.5.desc",
      image: "/images/treatments/gum-care.png",
    },
    {
      id: "general",
      titleKey: "cards.7.title",
      descKey: "cards.7.desc",
      image: "/images/treatments/general-and-preventive.png",
    },
  ];

  return (
    <section className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl">
      <SplitSectionBackground inverted={!isRtl} waveVariant="B" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 p-6 rounded-3xl bg-[#FCFAF5]/90 border border-[#C8A232]/35 shadow-md">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-3">
            {isRtl ? "منظومة العلاجات المتخصصة في عياداتنا" : "Our Comprehensive Treatment Offerings"}
          </h2>
          <p className="text-xs sm:text-sm text-[#2A3B56] font-body leading-relaxed">
            {isRtl
              ? "رعاية سريرية دقيقة بإشراف نخبة من كبار الاستشاريين، وباستخدام أحدث تقنيات التشخيص الرقمي ثلاثي الأبعاد."
              : "Exceptional clinical care guided by dedicated specialists with advanced 3D digital diagnosis."}
          </p>
        </div>

        {/* VIP Executive Experience Card */}
        <VipExecutiveCard isRtl={isRtl} locale={locale} />

        {/* 8 Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {treatments.map((treatment) => {
            const title = t(treatment.titleKey);
            const desc = t(treatment.descKey);

            return (
              <div
                key={treatment.id}
                className="group relative rounded-3xl overflow-hidden bg-white/95 border border-[#C8A232]/40 hover:border-[#C8A232] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between backdrop-blur-xs"
              >
                {/* Clean Image Frame */}
                <div className="relative w-full aspect-video overflow-hidden bg-[#020B1D]">
                  <Image
                    src={treatment.image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold font-display text-[#0F266A] mb-2 group-hover:text-[#955904] transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs text-[#2A3B56] font-body leading-relaxed mb-4">
                      {desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C8A232]/25 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <Link
                      href={`/${locale}/clinics#booking`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold font-body text-[#955904] hover:text-[#0F266A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{isRtl ? "طلب استشارة" : "Request Visit"}</span>
                      <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                    </Link>

                    {treatment.hasAlignersLink && (
                      <Link
                        href={`/${locale}/aligners`}
                        className="group/aligners inline-flex items-center gap-1 text-xs font-bold font-body text-[#955904] hover:text-[#0F266A] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t("discoverAligners")}</span>
                        <ArrowIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/aligners:translate-x-1 rtl:group-hover/aligners:-translate-x-1" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}