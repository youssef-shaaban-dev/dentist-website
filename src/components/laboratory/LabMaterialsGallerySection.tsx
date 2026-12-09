"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";

export function LabMaterialsGallerySection() {
  const t = useTranslations("labPage");
  const { isRtl } = useLanguage();

  const galleryImages = [
    {
      title: isRtl ? "عدسات فينير سويسرية فائقة النحافة" : "Ultra-Thin Aesthetic Veneers",
      image: "/images/TechnologyandMaterials/aesthetic-veneers.webp",
    },
    {
      title: isRtl ? "تيجان زركونيا وإيماكس متعددة الطبقات" : "Multilayer Zirconia & E.max Crowns",
      image: "/images/TechnologyandMaterials/zirconia-crowns.webp",
    },
    {
      title: isRtl ? "تعويضات زراعة دقيقة بنظام Titanium Bar" : "Precision Implant Titanium Bar Prosthetics",
      image: "/images/TechnologyandMaterials/implant-prosthetics.webp",
    },
  ];

  return (
    <section className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl">
      <SplitSectionBackground inverted={!isRtl} waveVariant="A" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 p-6 sm:p-8 rounded-3xl bg-[#011638]/85 backdrop-blur-md border border-[#DFBF57]/35 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">
          <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-[#DFBF57] mb-3">
            {t("techHeading")}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6">
            {t.raw("techList")?.map((tech: string, tIdx: number) => (
              <span
                key={tIdx}
                className="px-3.5 py-1.5 rounded-full bg-[#012052]/90 border border-[#DFBF57]/45 text-[#FAF1DD] font-bold text-xs font-mono shadow-xs"
              >
                {tech}
              </span>
            ))}
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-white mb-2">
            {t("galleryHeading")}
          </h3>
          <p className="text-xs sm:text-sm text-[#FAF1DD]/85 font-body">
            {t("gallerySub")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((item, gIdx) => (
            <div
              key={gIdx}
              className="rounded-3xl overflow-hidden bg-white/95 border border-[#C8A232]/40 shadow-md hover:border-[#DFBF57] hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative w-full h-60 sm:h-64 bg-[#0A1128] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="p-4 text-center bg-white/95 flex-1 flex items-center justify-center">
                <span className="text-xs sm:text-sm font-bold font-display text-[#0F266A] group-hover:text-[#955904] transition-colors">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
