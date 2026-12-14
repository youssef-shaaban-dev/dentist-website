"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage, type Locale } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import {
  Scroll,
  Crown,
  Share2,
  Check,
  Sparkles,
  BookOpen,
  Layers,
  ArrowRight,
  ArrowLeft,
  QrCode,
  Globe,
  X,
} from "lucide-react";

interface PlaquePoint {
  title: string;
  desc: string;
}

interface PlaqueData {
  id: string;
  plaqueNumber: string;
  badge: string;
  title: string;
  subtitle: string;
  hieroglyphsTitle: string;
  hieroglyphsText: string;
  translationTitle: string;
  translation: string;
  historicalContext: string;
  points: PlaquePoint[];
}

interface HeritagePlaqueSectionProps {
  plaque: PlaqueData;
  isFirst: boolean;
  nextPlaqueId?: string;
  nextPlaqueTitle?: string;
}

export function HeritagePlaqueSection({
  plaque,
  isFirst,
  nextPlaqueId,
  nextPlaqueTitle,
}: HeritagePlaqueSectionProps) {
  const { isRtl, locale, setLocale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState<"hieroglyphs" | "text">("hieroglyphs");
  const [copied, setCopied] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
      const hash = window.location.hash;
      if (hash === `#${plaque.id}`) {
        setIsHighlighted(true);
        const timer = setTimeout(() => setIsHighlighted(false), 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [plaque.id]);

  const plaqueUrl = `${origin || "https://magnificentsmileclinics.com"}/${locale}/our-heritage#${plaque.id}`;

  const copyPlaqueLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(plaqueUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const scrollToPlaque = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const languages: { code: Locale; label: string }[] = [
    { code: "ar", label: "العربية" },
    { code: "en", label: "English" },
    { code: "fr", label: "Français" },
    { code: "ru", label: "Русский" },
  ];

  return (
    <SplitSectionLayout
      id={plaque.id}
      waveVariant={isFirst ? "B" : "A"}
      mobileOrder="parchment-first"
      parchmentContent={
        <div
          className={`w-full max-w-xl mx-auto flex flex-col p-6 sm:p-8 rounded-3xl bg-[#FCFAF5]/95 border transition-all duration-700 shadow-xl backdrop-blur-md ${
            isHighlighted
              ? "border-[#955904] ring-4 ring-[#C8A232]/40 shadow-[0_0_40px_rgba(200,162,50,0.35)]"
              : "border-[#C8A232]/35 hover:border-[#955904]"
          }`}
        >
          {/* Badge & Title */}
          <div className="flex flex-col items-start mb-4 text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C8A232]/60 bg-white shadow-xs mb-2">
              {isFirst ? <Scroll className="w-3.5 h-3.5 text-[#955904]" /> : <Crown className="w-3.5 h-3.5 text-[#955904]" />}
              <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#955904] font-mono">
                {plaque.badge}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-[#0F266A] tracking-tight mb-1">
              {plaque.title}
            </h2>
            <p className="text-xs font-mono text-[#955904]">
              {plaque.subtitle}
            </p>
          </div>

          {/* Modern Literary Translation Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8A232]/40 shadow-xs mb-4 text-start">
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-[#C8A232]/20">
              <span className="text-[11px] font-mono font-bold text-[#955904] uppercase flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#955904]" />
                <span>{plaque.translationTitle}</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#FAF1DD] text-[10px] font-mono text-[#955904] font-bold uppercase">
                {locale}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#0F266A] font-display font-medium leading-loose whitespace-pre-line">
              {plaque.translation}
            </p>
          </div>

          {/* Historical Context Note */}
          <div className="p-3.5 rounded-xl bg-[#FAF1DD]/80 border border-[#C8A232]/30 mb-4 text-start">
            <p className="text-[11px] sm:text-xs text-[#2A3B56] font-body leading-relaxed">
              <strong className="text-[#955904] font-mono block mb-1">
                {isRtl ? "السياق التاريخي للألواح:" : "Historical Context:"}
              </strong>
              {plaque.historicalContext}
            </p>
          </div>

          {/* 3 Pillars Grid */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5 text-start">
            {plaque.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white/80 border border-[#C8A232]/30 hover:border-[#955904] transition-all flex flex-col justify-between"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-5 h-5 rounded-md bg-[#FAF1DD] text-[#955904] flex items-center justify-center font-mono text-[10px] font-bold">
                    {idx + 1}
                  </div>
                  <h4 className="text-[11px] font-bold font-display text-[#0F266A] line-clamp-1">
                    {pt.title}
                  </h4>
                </div>
                <p className="text-[10px] text-[#2A3B56]/80 font-body leading-relaxed line-clamp-3">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div> */}

          {/* In-Plaque Language Switcher & QR Tools Bar */}
          <div className="pt-4 border-t border-[#C8A232]/25 flex flex-wrap items-center justify-between gap-2.5">
            {/* Quick Language Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-white border border-[#C8A232]/35 shadow-xs">
              <span className="text-[10px] font-mono font-bold text-[#955904] px-1.5 flex items-center gap-1">
                <Globe className="w-3 h-3" />
                <span className="hidden sm:inline">{isRtl ? "اللغة:" : "Lang:"}</span>
              </span>
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLocale(item.code);
                    if (typeof window !== "undefined") {
                      window.location.hash = `#${plaque.id}`;
                    }
                  }}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold font-mono transition-all cursor-pointer ${
                    locale === item.code
                      ? "bg-[#955904] text-white shadow-xs font-black"
                      : "text-[#0F266A] hover:bg-[#FAF1DD]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* QR & Share Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF1DD] hover:bg-[#F3E5AB] border border-[#C8A232]/50 text-[#955904] text-[11px] font-mono font-bold transition-all cursor-pointer"
                title="View QR Code for Clinic Wall"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>QR Code</span>
              </button>

              <button
                type="button"
                onClick={copyPlaqueLink}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF1DD] border border-[#C8A232]/40 text-[#0F266A] text-[11px] font-mono font-bold transition-all cursor-pointer"
                title="Copy direct link for this plaque"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span className="text-[#25D366]">{isRtl ? "تم النسخ!" : "Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isRtl ? "نسخ الرابط" : "Copy Link"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Sacred CNC Wall Plaque (Obsidian Cedar & Egyptian Gold) */}
          <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#0c1a38] via-[#051126] to-[#081b40] border-2 border-[#DFBF57]/80 shadow-[0_16px_45px_rgba(1,32,82,0.65)] p-5 sm:p-7 flex flex-col justify-between group">
            {/* Pharaonic Gold Corner Ornaments */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#DFBF57] pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#DFBF57] pointer-events-none" />

            {/* Ambient Radial Glow */}
            <div className="absolute inset-0 bg-[#DFBF57]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Plaque Header inside CNC Card */}
            <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#DFBF57]/25 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase">
                  {isRtl ? "نقش جداري محفور بدقة CNC" : "Precision CNC Wall Inscription"}
                </span>
              </div>
              <div className="inline-flex items-center p-0.5 rounded-full bg-[#011638] border border-[#DFBF57]/40 text-[10px] font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab("hieroglyphs")}
                  className={`px-2 py-0.5 rounded-full font-bold transition-all cursor-pointer ${
                    activeTab === "hieroglyphs"
                      ? "bg-[#DFBF57] text-[#020B1D]"
                      : "text-[#FAF1DD]/80 hover:text-white"
                  }`}
                >
                  {isRtl ? "الهيروغليفية" : "Glyphs"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("text")}
                  className={`px-2 py-0.5 rounded-full font-bold transition-all cursor-pointer ${
                    activeTab === "text"
                      ? "bg-[#DFBF57] text-[#020B1D]"
                      : "text-[#FAF1DD]/80 hover:text-white"
                  }`}
                >
                  {isRtl ? "الترجمة" : "Text"}
                </button>
              </div>
            </div>

            {/* Content Display: Hieroglyphs or Text */}
            {activeTab === "hieroglyphs" ? (
              <div className="py-5 px-3 sm:px-4 rounded-2xl bg-black/45 border border-[#DFBF57]/30 text-center relative z-10 shadow-inner my-2">
                <div
                  className="hieroglyphs-display text-[#DFBF57] font-serif text-lg sm:text-2xl leading-[2.3] tracking-[0.25em] select-all drop-shadow-[0_2px_12px_rgba(223,191,87,0.45)] whitespace-pre-line"
                  style={{
                    fontFamily: "'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Gardiner', serif",
                  }}
                >
                  {plaque.hieroglyphsText}
                </div>
              </div>
            ) : (
              <div className="py-5 px-4 rounded-2xl bg-white/[0.05] border border-[#DFBF57]/30 text-start relative z-10 shadow-inner my-2">
                <p className="text-white font-display text-xs sm:text-sm leading-loose whitespace-pre-line">
                  {plaque.translation}
                </p>
              </div>
            )}

            {/* Bottom Inscription Caption */}
            <div className="mt-3 pt-3 border-t border-[#DFBF57]/20 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#FAF1DD]/70 relative z-10">
              <span>{isRtl ? "الخط الهيروغليفي الأصيل" : "Sacred Pharaonic Glyphs"}</span>
              <span className="text-[#DFBF57] font-bold">Magnificent Smile Clinics</span>
            </div>

            {/* Next Plaque Navigator inside Royal Card */}
            {nextPlaqueId && nextPlaqueTitle && (
              <div className="mt-4 pt-3 border-t border-[#DFBF57]/20 flex justify-end relative z-10">
                <button
                  type="button"
                  onClick={() => scrollToPlaque(nextPlaqueId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-bold text-[11px] uppercase tracking-wider shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span>{nextPlaqueTitle}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      }
    >
      {/* QR Code Modal Dialog */}
      {qrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl p-6 bg-[#03112E] border-2 border-[#DFBF57] shadow-2xl text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#DFBF57] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center mx-auto mb-3 shadow-md">
              <QrCode className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold font-display text-white mb-1">
              {isRtl ? `رمز QR: ${plaque.plaqueNumber}` : `QR Code: ${plaque.plaqueNumber}`}
            </h3>
            <p className="text-xs text-[#DFBF57] font-mono mb-4">
              {plaque.title}
            </p>

            <div className="p-4 rounded-2xl bg-[#FAF1DD] inline-block shadow-inner mb-4">
              <Image
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                  plaqueUrl
                )}&color=020B1D&bgcolor=FAF1DD`}
                alt="Clinic Plaque QR Code"
                width={200}
                height={200}
                className="w-44 h-44 object-contain rounded-lg"
                unoptimized
              />
            </div>

            <p className="text-[11px] text-[#FAF1DD]/80 font-body mb-4 leading-relaxed">
              {isRtl
                ? "يمكنك طباعة هذا الرمز أو وضعه بجوار اللوحة الجدارية في العيادة لتوجيه الزوار مباشرة إلى هذا القسم."
                : "Print or engrave this QR code beside the wall plaque in the clinic to direct visitors straight to this section."}
            </p>

            <div className="p-2.5 rounded-xl bg-black/40 border border-[#DFBF57]/30 text-[10px] font-mono text-[#DFBF57] break-all mb-4 select-all">
              {plaqueUrl}
            </div>

            <button
              onClick={copyPlaqueLink}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-bold text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#020B1D]" />
                  <span>{isRtl ? "تم نسخ الرابط بنجاح!" : "Link Copied!"}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>{isRtl ? "نسخ رابط الـ QR" : "Copy QR Link"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </SplitSectionLayout>
  );
}
