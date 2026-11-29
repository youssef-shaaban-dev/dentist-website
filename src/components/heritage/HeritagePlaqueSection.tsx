"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage, type Locale } from "@/i18n/IntlProviderWrapper";
import {
  Scroll,
  Crown,
  Share2,
  Check,
  Sparkles,
  BookOpen,
  Eye,
  Columns,
  Layers,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  QrCode,
  Globe,
  X,
  Download,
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

  const [activeTab, setActiveTab] = useState<"dual" | "hieroglyphs" | "text">("dual");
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

  const languages: { code: Locale; label: string; flag: string }[] = [
    { code: "ar", label: "العربية", flag: "🇪🇬" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "ru", label: "Русский", flag: "🇷🇺" },
  ];

  return (
    <section
      id={plaque.id}
      className={`relative w-full py-16 lg:py-24 scroll-mt-20 overflow-hidden ${
        isFirst ? "bg-[#020B1D]" : "bg-gradient-to-b from-[#020B1D] via-[#04112E] to-[#020B1D]"
      }`}
    >
      {/* Background Pharaonic Radial Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#DFBF57]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#012052]/50 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Plaque Header Capsule */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#011638]/90 border border-[#DFBF57]/60 text-[#DFBF57] font-mono text-xs font-bold tracking-widest uppercase mb-3 shadow-md backdrop-blur-md">
            {isFirst ? <Scroll className="w-3.5 h-3.5" /> : <Crown className="w-3.5 h-3.5" />}
            <span>{plaque.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight mb-2">
            {plaque.title}
          </h2>

          <p className="text-xs sm:text-sm font-mono text-[#DFBF57] max-w-2xl mb-4">
            {plaque.subtitle}
          </p>

          {/* CNC Relief Wall Plaque Verification Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-[#DFBF57]/30 text-[11px] font-mono text-[#FAF1DD]/80">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>
              {isRtl
                ? "نقش جداري محفور بتقنية CNC داخل العيادة"
                : "CNC-Carved Wall Plaque Inside Clinic"}
            </span>
          </div>
        </div>

        {/* Master Museum Plaque Frame */}
        <div
          className={`relative rounded-3xl p-5 sm:p-8 lg:p-10 transition-all duration-700 bg-gradient-to-br from-[#061536] via-[#030E26] to-[#0A2254] border-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] ${
            isHighlighted
              ? "border-[#DFBF57] ring-4 ring-[#DFBF57]/50 shadow-[0_0_60px_rgba(223,191,87,0.45)]"
              : "border-[#C8A232]/60 hover:border-[#DFBF57]"
          }`}
        >
          {/* Pharaonic Gold Corner Accents */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#DFBF57] pointer-events-none" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#DFBF57] pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#DFBF57] pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#DFBF57] pointer-events-none" />

          {/* Top Control Bar: View Modes + In-Plaque Language Switcher + QR Tool */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#DFBF57]/20">
            {/* View Mode Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-[#011638]/90 border border-[#DFBF57]/40 backdrop-blur-md text-[11px] sm:text-xs font-mono">
              <button
                type="button"
                onClick={() => setActiveTab("dual")}
                className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "dual"
                    ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                    : "text-[#FAF1DD]/80 hover:text-white"
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>{isRtl ? "عرض ثنائي معاً" : "Dual View"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("hieroglyphs")}
                className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "hieroglyphs"
                    ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                    : "text-[#FAF1DD]/80 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isRtl ? "النقش الهيروغليفي" : "Hieroglyphs"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("text")}
                className={`px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "text"
                    ? "bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white shadow-sm"
                    : "text-[#FAF1DD]/80 hover:text-white"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isRtl ? "النص الأدبي" : "Inscription"}</span>
              </button>
            </div>

            {/* In-Plaque Fast Language Switcher (For international clinic visitors) */}
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-[#DFBF57]/30">
              <span className="text-[10px] font-mono font-bold text-[#DFBF57] px-2 flex items-center gap-1">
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
                  className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono transition-all cursor-pointer ${
                    locale === item.code
                      ? "bg-[#DFBF57] text-[#020B1D] shadow-sm font-black"
                      : "text-[#FAF1DD]/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Actions: QR Code Tool + Copy Link */}
            <div className="flex items-center gap-2">
              {/* QR Code Modal Trigger */}
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DFBF57]/15 hover:bg-[#DFBF57]/25 border border-[#DFBF57]/50 text-[#DFBF57] text-xs font-mono font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                title={isRtl ? "عرض رمز الـ QR لهذه اللوحة للطباعة بالعيادة" : "View & Print QR Code for Clinic"}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>QR Code</span>
              </button>

              {/* Copy Direct QR Anchor Link */}
              <button
                type="button"
                onClick={copyPlaqueLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-[#DFBF57]/40 text-[#DFBF57] hover:text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                title="Copy direct link for this wall plaque"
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

          {/* DUAL VIEW (Default & Recommended) */}
          {activeTab === "dual" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch animate-fadeIn">
              {/* Hieroglyphic Engraving Panel (6 Cols) */}
              <div className="lg:col-span-6 rounded-2xl p-5 sm:p-7 bg-[#020B1D]/90 border border-[#DFBF57]/50 shadow-inner flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#DFBF57]/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#DFBF57]/20">
                    <span className="text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#DFBF57]" />
                      <span>{plaque.hieroglyphsTitle}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#DFBF57]/15 text-[10px] font-mono text-[#DFBF57] font-bold">
                      {isRtl ? "نقش CNC جداري أصيل" : "Sacred CNC Glyphs"}
                    </span>
                  </div>

                  {/* Hieroglyphic Text Display */}
                  <div
                    className="hieroglyphs-display py-4 px-3 sm:px-4 rounded-xl bg-black/40 border border-[#DFBF57]/30 text-[#DFBF57] font-serif text-lg sm:text-2xl leading-[2.2] tracking-[0.25em] text-center select-all drop-shadow-[0_2px_12px_rgba(223,191,87,0.45)] whitespace-pre-line"
                    style={{
                      fontFamily: "'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Gardiner', serif",
                    }}
                  >
                    {plaque.hieroglyphsText}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DFBF57]/15 flex items-center justify-between text-[11px] font-mono text-[#FAF1DD]/60">
                  <span>{isRtl ? "الخط المقدس • مصر القديمة" : "Ancient Egyptian Inscription"}</span>
                  <span className="text-[#DFBF57] font-bold">~ 2600 BCE</span>
                </div>
              </div>

              {/* Modern Inscription Panel (6 Cols) */}
              <div className="lg:col-span-6 rounded-2xl p-5 sm:p-7 bg-[#011638]/90 border border-[#DFBF57]/50 shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-[#0F266A]/40 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#DFBF57]/20">
                    <span className="text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#DFBF57]" />
                      <span>{plaque.translationTitle}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#FAF1DD] font-bold uppercase">
                      {locale}
                    </span>
                  </div>

                  {/* Modern Text Inscription */}
                  <div className="p-4 sm:p-6 rounded-xl bg-white/[0.04] border border-[#DFBF57]/25 text-white font-display text-sm sm:text-base leading-loose whitespace-pre-line text-start shadow-sm">
                    {plaque.translation}
                  </div>
                </div>

                {/* Historical Context Note */}
                <div className="mt-5 p-3.5 rounded-xl bg-[#DFBF57]/10 border border-[#DFBF57]/30 text-start">
                  <p className="text-[11px] sm:text-xs text-[#FAF1DD]/90 font-body leading-relaxed">
                    <strong className="text-[#DFBF57] font-mono block mb-1">
                      {isRtl ? "السياق التاريخي للألواح:" : "Historical Context:"}
                    </strong>
                    {plaque.historicalContext}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SINGLE VIEW: HIEROGLYPHS ONLY */}
          {activeTab === "hieroglyphs" && (
            <div className="rounded-2xl p-6 sm:p-10 bg-[#020B1D]/95 border border-[#DFBF57]/60 shadow-inner text-center animate-fadeIn">
              <span className="text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block mb-4">
                {plaque.hieroglyphsTitle}
              </span>
              <div
                className="hieroglyphs-display py-6 px-4 rounded-xl bg-black/50 border border-[#DFBF57]/40 text-[#DFBF57] text-2xl sm:text-3xl lg:text-4xl leading-[2.4] tracking-[0.3em] select-all drop-shadow-[0_4px_16px_rgba(223,191,87,0.5)] whitespace-pre-line"
                style={{
                  fontFamily: "'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Gardiner', serif",
                }}
              >
                {plaque.hieroglyphsText}
              </div>
            </div>
          )}

          {/* SINGLE VIEW: TEXT ONLY */}
          {activeTab === "text" && (
            <div className="rounded-2xl p-6 sm:p-10 bg-[#011638]/95 border border-[#DFBF57]/60 shadow-xl text-center animate-fadeIn">
              <span className="text-xs font-mono font-bold text-[#DFBF57] tracking-wider uppercase block mb-4">
                {plaque.translationTitle}
              </span>
              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] border border-[#DFBF57]/30 text-white font-display text-base sm:text-lg lg:text-xl leading-loose whitespace-pre-line max-w-3xl mx-auto shadow-sm">
                {plaque.translation}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-[#DFBF57]/10 border border-[#DFBF57]/30 text-start max-w-3xl mx-auto">
                <p className="text-xs text-[#FAF1DD]/90 font-body leading-relaxed">
                  <strong className="text-[#DFBF57] font-mono block mb-1">
                    {isRtl ? "السياق التاريخي للألواح:" : "Historical Context:"}
                  </strong>
                  {plaque.historicalContext}
                </p>
              </div>
            </div>
          )}

          {/* 3 Pillars of Heritage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#DFBF57]/20">
            {plaque.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/[0.04] border border-[#DFBF57]/30 hover:border-[#DFBF57] transition-all backdrop-blur-xs flex flex-col justify-between group/pt"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-[#DFBF57]/15 text-[#DFBF57] flex items-center justify-center font-mono text-xs font-bold">
                    {idx + 1}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold font-display text-white group-hover/pt:text-[#DFBF57] transition-colors">
                    {pt.title}
                  </h4>
                </div>
                <p className="text-[11px] sm:text-xs text-[#FAF1DD]/75 font-body leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Next Plaque Jump Navigator */}
          {nextPlaqueId && nextPlaqueTitle && (
            <div className="mt-8 pt-6 border-t border-[#DFBF57]/20 flex justify-end">
              <button
                type="button"
                onClick={() => scrollToPlaque(nextPlaqueId)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DFBF57] via-[#F6E29F] to-[#DFBF57] text-[#020B1D] font-bold text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] transition-all cursor-pointer"
              >
                <span>{nextPlaqueTitle}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* QR Code Modal for Clinic Wall Plaque */}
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
            {/* Close Button */}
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

            {/* Rendered QR Code Image */}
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

            {/* Plaque Direct URL Display */}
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
    </section>
  );
}

