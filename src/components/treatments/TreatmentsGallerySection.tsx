"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { ImageLightbox, type LightboxImage } from "@/components/ui/ImageLightbox";
import { Crown, CalendarCheck, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

type FilterCategory = "all" | "veneers" | "aesthetic" | "crowns" | "implants";

interface GalleryCase {
  id: string;
  category: Exclude<FilterCategory, "all">;
  label: string;
  beforeImg?: string;
  afterImg?: string;
  image?: string;
  isDuo?: boolean;
  clinicalTag: string;
}

export function TreatmentsGallerySection() {
  const t = useTranslations("treatmentsPage");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[];
    index: number;
  } | null>(null);

  const galleryCases: GalleryCase[] = [
    {
      id: "case-veneers-incisors",
      category: "veneers",
      label: isRtl ? "ترميم القواطع وعدسات فينير E.max" : "Incisor Restoration & E.max Veneers",
      beforeImg: "/images/cases/case-2-before.jpg",
      afterImg: "/images/cases/case-2-after.jpg",
      clinicalTag: isRtl ? "فينير E.max" : "E.max Veneers",
    },
    {
      id: "case-gingival",
      category: "aesthetic",
      label: isRtl ? "تجميل الابتسامة اللثوية وعدسات E.max" : "Gingival Smile Recontouring",
      beforeImg: "/images/cases/case-7-before.jpg",
      afterImg: "/images/cases/case-7-after.jpg",
      clinicalTag: isRtl ? "تجميل لثوي" : "Gingival Design",
    },
    {
      id: "case-hollywood",
      category: "aesthetic",
      label: isRtl ? "تصميم ابتسامة هوليوود المتكاملة" : "Hollywood Smile Makeover",
      beforeImg: "/images/cases/case-8-before.jpg",
      afterImg: "/images/cases/case-8-after.jpg",
      clinicalTag: isRtl ? "ابتسامة هوليوود" : "Hollywood Smile",
    },
    {
      id: "case-men-veneers",
      category: "veneers",
      label: isRtl ? "ابتسامة هوليوود وتبييض الأسنان للرجال" : "Men's Aesthetic Veneers",
      beforeImg: "/images/cases/case-3-before.jpg",
      afterImg: "/images/cases/case-3-after.jpg",
      clinicalTag: isRtl ? "تجميل أسنان" : "Aesthetic Smile",
    },
    {
      id: "case-enamel-restoration",
      category: "veneers",
      label: isRtl ? "إعادة تأهيل وتجميل الأسنان المتهالكة" : "Enamel Restoration & Whitening",
      beforeImg: "/images/cases/case-4-before.jpg",
      afterImg: "/images/cases/case-4-after.jpg",
      clinicalTag: isRtl ? "عدسات لاصقة خزفية" : "Ceramic Veneers / Contact Lenses",
    },
    {
      id: "case-friend-1",
      category: "veneers",
      label: isRtl ? "عدسات فينير رقمية ميكرونية" : "Precision Digital Veneers",
      beforeImg: "/images/cases/case-5-before.jpg",
      afterImg: "/images/cases/case-5-after.jpg",
      clinicalTag: isRtl ? "فينير رقمي" : "Digital Veneers",
    },
    {
      id: "case-friend-2",
      category: "veneers",
      label: isRtl ? "تصميم الابتسامة وتعديل العضة" : "Bite Correction & Smile Design",
      beforeImg: "/images/cases/case-6-before.jpg",
      afterImg: "/images/cases/case-6-after.jpg",
      clinicalTag: isRtl ? "تصميم ابتسامة" : "Smile Design",
    },
    {
      id: "case-duo",
      category: "aesthetic",
      label: isRtl ? "قصة نجاح مشتركة لصديقين بابتسامة متألقة" : "Shared Patient Success Story",
      isDuo: true,
      image: "/images/cases/case-duo-friends.jpg",
      clinicalTag: isRtl ? "توثيق سريري" : "Clinical Proof",
    },
    {
      id: "case-allon6",
      category: "crowns",
      label: isRtl ? "زراعة وترميم كامل الفك All-on-6" : "All-on-6 Full Arch Reconstruction",
      beforeImg: "/images/cases/case-1-before.jpg",
      afterImg: "/images/cases/case-1-after.jpg",
      clinicalTag: isRtl ? "تعويض فكي كامل" : "Full Mouth Rehab",
    },
    // قسم All-on-6 (implants) مفرغ حالياً لإضافة الحالات فيه مستقبلاً
  ];

  const filterOptions: { id: FilterCategory; label: string }[] = [
    { id: "all", label: isRtl ? "الكل (جميع الحالات)" : "All Cases" },
    { id: "veneers", label: isRtl ? "عدسات وفينير E.max" : "Veneers" },
    { id: "aesthetic", label: isRtl ? "ابتسامة هوليوود وتجميل اللثة" : "Hollywood & Gum" },
    { id: "crowns", label: isRtl ? "تيجان الأسنان" : "Crowns" },
    { id: "implants", label: isRtl ? "زراعة كامل الفك" : "All-on-6" },
  ];

  const filteredCases =
    activeFilter === "all"
      ? galleryCases
      : galleryCases.filter((c) => c.category === activeFilter);

  return (
    <section
      id="smile-gallery"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl"
    >
      <SplitSectionBackground inverted={!isRtl} waveVariant="A" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Gallery Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#C8A232]/25">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C8A232]/50 bg-white/90 shadow-xs mb-3 w-fit">
              <Crown className="w-3.5 h-3.5 text-[#955904]" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#955904] font-mono">
                {isRtl ? "معرض الحالات السريرية الحقيقية" : "REAL CLINICAL SMILE GALLERY"}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0F266A] tracking-tight mb-2">
              {t("galleryHeadline")}
            </h2>

            <p className="text-xs sm:text-sm text-[#2A3B56] font-body leading-relaxed max-w-2xl">
              {isRtl
                ? "توثيق فوتوغرافي عالي الدقة لحالات سريرية حقيقية لمرضى عياداتنا، خضعت لخطط علاجية شاملة من زراعة الأسنان، الفينير، وتصميم الابتسامة بمعملنا الرقمي الحصري."
                : "High-resolution photographic documentation of real patient cases performed at our clinics, utilizing Swiss materials and digital precision."}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {filterOptions.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold font-display transition-all duration-300 border cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-[#012052] text-white border-[#C8A232] shadow-md ring-1 ring-[#C8A232]"
                    : "bg-white/90 text-[#4A5E7B] border-[#C8A232]/35 hover:bg-[#FAF1DC]/50 hover:text-[#012052]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stacked Large Cards (Mobile & Desktop) */}
        {filteredCases.length > 0 ? (
          <div className="flex flex-col gap-6 sm:gap-8 max-w-4xl mx-auto">
            {filteredCases.map((item) => {
              if (item.isDuo) {
                return (
                  <div
                    key={item.id}
                    className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#03112E] to-[#01091A] border-2 border-[#DFBF57] p-4 sm:p-6 flex flex-col justify-between shadow-[0_12px_30px_rgba(1,32,82,0.6)] backdrop-blur-md"
                  >
                    <div
                      onClick={() =>
                        setLightboxState({
                          images: [{ src: item.image!, alt: item.label }],
                          index: 0,
                        })
                      }
                      className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black/60 border border-[#DFBF57]/50 cursor-zoom-in"
                    >
                      <Image
                        src={item.image!}
                        alt={item.label}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-contain"
                      />
                      <div className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#012052]/90 border border-[#DFBF57] text-[10px] sm:text-xs font-mono font-bold text-[#DFBF57] shadow-md">
                        {item.clinicalTag}
                      </div>
                    </div>

                    <div className="pt-4 text-center">
                      <h3 className="text-sm sm:text-base font-bold font-display text-white mb-1">
                        {item.label}
                      </h3>
                      <p className="text-xs text-[#FAF1DD]/80 font-body">
                        {isRtl
                          ? "ابتسامة متناسقة مفعمة بالثقة تجمع صديقين بعد إتمام خطتهما العلاجية."
                          : "Two friends celebrating their radiant new Hollywood smiles."}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="rounded-3xl overflow-hidden bg-[#03112E]/95 border-2 border-[#C8A232]/60 hover:border-[#DFBF57] p-4 sm:p-6 flex flex-col gap-4 shadow-[0_12px_30px_rgba(1,32,82,0.6)] backdrop-blur-md transition-all duration-300"
                >
                  {/* Before & After Dual Images */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {/* Before */}
                    <div
                      onClick={() =>
                        setLightboxState({
                          images: [
                            { src: item.beforeImg!, alt: `${item.label} - Before` },
                            { src: item.afterImg!, alt: `${item.label} - After` },
                          ],
                          index: 0,
                        })
                      }
                      className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black/50 border border-amber-500/40 cursor-zoom-in"
                    >
                      <Image
                        src={item.beforeImg!}
                        alt={`${item.label} - Before`}
                        fill
                        sizes="(max-width: 640px) 100vw, 440px"
                        className="object-contain"
                      />
                      <span className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-full bg-black/85 text-[10px] sm:text-xs font-mono text-amber-200 border border-amber-500/50 shadow-xs">
                        {isRtl ? "قبل العلاج" : "Before"}
                      </span>
                    </div>

                    {/* After */}
                    <div
                      onClick={() =>
                        setLightboxState({
                          images: [
                            { src: item.beforeImg!, alt: `${item.label} - Before` },
                            { src: item.afterImg!, alt: `${item.label} - After` },
                          ],
                          index: 1,
                        })
                      }
                      className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black/50 border border-[#DFBF57]/60 cursor-zoom-in"
                    >
                      <Image
                        src={item.afterImg!}
                        alt={`${item.label} - After`}
                        fill
                        sizes="(max-width: 640px) 100vw, 440px"
                        className="object-contain"
                      />
                      <span className="absolute bottom-2.5 start-2.5 px-2.5 py-1 rounded-full bg-[#012052]/90 text-[10px] sm:text-xs font-mono text-[#DFBF57] border border-[#DFBF57]/70 shadow-xs">
                        {isRtl ? "بعد العلاج" : "After"}
                      </span>
                    </div>
                  </div>

                  {/* Caption & Category */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <h3 className="text-sm sm:text-base font-bold font-display text-white">
                      {item.label}
                    </h3>
                    <span className="text-[11px] font-mono text-[#DFBF57] bg-white/10 px-2.5 py-1 rounded-md border border-white/15">
                      {item.clinicalTag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto rounded-3xl bg-[#03112E]/95 border-2 border-[#DFBF57]/70 p-8 sm:p-10 text-center shadow-[0_12px_30px_rgba(1,32,82,0.5)]">
            <div className="w-11 h-11 rounded-2xl bg-[#DFBF57]/15 border border-[#DFBF57]/40 text-[#DFBF57] flex items-center justify-center mx-auto mb-3.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold font-display text-white mb-2">
              {activeFilter === "implants"
                ? isRtl
                  ? "قسم All-on-6 قيد التحديث"
                  : "All-on-6 Section Coming Soon"
                : isRtl
                ? "لا توجد حالات متاحة حالياً"
                : "No Cases Available Right Now"}
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF1DD]/80 font-body leading-relaxed">
              {activeFilter === "implants"
                ? isRtl
                  ? "لا توجد عناصر مضافة في هذا القسم حالياً، وسيتم إضافة حالات جديدة فيه مستقبلاً."
                  : "No items have been added to this section yet — new cases will be added in the future."
                : isRtl
                ? "لا توجد عناصر مضافة في هذا القسم حالياً، وسيتم إضافة حالات جديدة فيه مستقبلاً."
                : "No items are available in this section yet — new cases will be added in the future."}
            </p>
          </div>
        )}

        {/* Bottom Book Consultation Banner */}
        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/clinics#booking`}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <CalendarCheck className="w-4 h-4 text-white" />
            <span>{isRtl ? "احجز كشفك لمعاينة وتصميم ابتسامتك" : "Schedule Your Smile Consultation"}</span>
            <ArrowIcon className="w-4 h-4 text-white" />
          </Link>
        </div>
      </div>

      <ImageLightbox
        images={lightboxState?.images ?? []}
        initialIndex={lightboxState?.index ?? 0}
        isOpen={lightboxState !== null}
        onClose={() => setLightboxState(null)}
      />
    </section>
  );
}