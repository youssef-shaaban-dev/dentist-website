"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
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

function PharaonicCardOrnaments({ prefix, showLotus = true }: { prefix: string; showLotus?: boolean }) {
  return (
    <>
      <div className="absolute inset-2.5 rounded-xl border border-[#C8A232]/40 pointer-events-none" />
      {[
        "top-2.5 left-2.5",
        "top-2.5 right-2.5 -scale-x-100",
        "bottom-2.5 left-2.5 -scale-y-100",
        "bottom-2.5 right-2.5 scale-[-1]",
      ].map((pos, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 48 48"
          className={`absolute ${pos} w-9 h-9 sm:w-11 sm:h-11 pointer-events-none opacity-90`}
        >
          <defs>
            <linearGradient id={`${prefix}-lotus-${idx}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6E29F" />
              <stop offset="50%" stopColor="#DFBF57" />
              <stop offset="100%" stopColor="#955904" />
            </linearGradient>
          </defs>
          <path d="M 2,2 C 18,2 28,8 30,18 C 20,16 12,12 2,2 Z" fill={`url(#${prefix}-lotus-${idx})`} />
          <path d="M 2,2 C 2,18 8,28 18,30 C 16,20 12,12 2,2 Z" fill={`url(#${prefix}-lotus-${idx})`} />
          <path d="M 2,2 C 12,10 18,16 20,20 C 14,18 8,12 2,2 Z" fill="#F6E29F" opacity="0.7" />
        </svg>
      ))}
      {showLotus && (
        <div className="flex flex-col items-center justify-center mb-3 relative z-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 28"
            className="w-8 h-6 text-[#C8A232] drop-shadow-[0_2px_8px_rgba(200,162,50,0.35)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 4 C16 10 15 16 20 22 C25 16 24 10 20 4 Z" />
            <path d="M20 22 C13 19 9 13 8 7 C13 9 17 14 20 22 Z" />
            <path d="M20 22 C27 19 31 13 32 7 C27 9 23 14 20 22 Z" />
            <path d="M12 24 L28 24" />
          </svg>
        </div>
      )}
    </>
  );
}

export function HeritagePlaqueSection({
  plaque,
  isFirst,
  nextPlaqueId,
  nextPlaqueTitle,
}: HeritagePlaqueSectionProps) {
  const tUi = useTranslations("heritagePage.ui");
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
    { code: "en", label: "EN" },
    { code: "ar", label: "AR" },
    { code: "de", label: "DE" },
    { code: "ru", label: "RU" },
    { code: "pl", label: "PL" },
    { code: "fr", label: "FR" },
    { code: "es", label: "ES" },
    { code: "cs", label: "CS" },
  ];

  return (
    <SplitSectionLayout
      id={plaque.id}
      waveVariant={isFirst ? "B" : "A"}
      mobileOrder="parchment-first"
      parchmentContent={
        <div
          className={`relative w-full max-w-xl mx-auto flex flex-col p-6 sm:p-8 rounded-2xl bg-[#FCFAF5]/95 border-2 transition-all duration-700 shadow-xl backdrop-blur-md overflow-hidden ${
            isHighlighted
              ? "border-[#955904] ring-4 ring-[#C8A232]/40 shadow-[0_0_40px_rgba(200,162,50,0.35)]"
              : "border-[#C8A232]/70 hover:border-[#955904]"
          }`}
        >
          <PharaonicCardOrnaments prefix={`${plaque.id}-light`} />
          {/* Badge & Title */}
          <div className="flex flex-col items-start mb-4 text-start relative z-10">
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
                {tUi("historicalContextLabel")}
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
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-white border border-[#C8A232]/35 shadow-xs">
              <span className="text-[10px] font-mono font-bold text-[#955904] px-1.5 flex items-center gap-1">
                <Globe className="w-3 h-3" />
                <span className="hidden sm:inline">{tUi("langLabel")}</span>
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
                title={tUi("viewQrTitle")}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{tUi("qrCodeBtn")}</span>
              </button>

              <button
                type="button"
                onClick={copyPlaqueLink}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF1DD] border border-[#C8A232]/40 text-[#0F266A] text-[11px] font-mono font-bold transition-all cursor-pointer"
                title={tUi("copyLinkTitle")}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span className="text-[#25D366]">{tUi("copied")}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{tUi("copyLink")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      }
      royalBlueContent={
        <div className="w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Sacred CNC Wall Plaque (Pharaonic Museum Frame & Egyptian Gold) */}
          <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#0A2563] via-[#05163F] to-[#030F2D] border-2 border-[#DFBF57] shadow-[0_20px_55px_rgba(1,22,68,0.7)] p-6 sm:p-8 flex flex-col justify-between group">
            <PharaonicCardOrnaments prefix={`${plaque.id}-dark`} />

            {/* Ambient Radial Glow */}
            <div className="absolute inset-0 bg-[#DFBF57]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Plaque Header inside CNC Card */}
            <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#DFBF57]/25 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#DFBF57] tracking-wider uppercase">
                  {tUi("precisionCncHeader")}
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
                  {tUi("glyphsToggle")}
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
                  {tUi("textToggle")}
                </button>
              </div>
            </div>

            {/* Content Display: Hieroglyphs or Text */}
            {activeTab === "hieroglyphs" ? (
              <div className="py-6 px-3 sm:px-5 rounded-xl bg-[#020B1D]/45 border border-[#DFBF57]/25 text-center relative z-10 shadow-inner my-2">
                <div
                  className="hieroglyphs-display text-[#DFBF57] font-serif text-lg sm:text-2xl leading-[2.3] tracking-[0.25em] select-all drop-shadow-[0_2px_12px_rgba(223,191,87,0.5)] whitespace-pre-line"
                  style={{
                    fontFamily: "'Noto Sans Egyptian Hieroglyphs', 'Segoe UI Historic', 'Gardiner', serif",
                  }}
                >
                  {plaque.hieroglyphsText}
                </div>
              </div>
            ) : (
              <div className="py-5 px-4 rounded-xl bg-white/[0.05] border border-[#DFBF57]/30 text-start relative z-10 shadow-inner my-2">
                <p className="text-white font-display text-xs sm:text-sm leading-loose whitespace-pre-line">
                  {plaque.translation}
                </p>
              </div>
            )}

            {/* Center Gold Line Accent */}
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#DFBF57]/70 to-transparent mx-auto my-2 relative z-10" />

            {/* Bottom Inscription Caption */}
            <div className="mt-2 pt-3 border-t border-[#DFBF57]/20 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#FAF1DD]/75 relative z-10">
              <span>{tUi("sacredGlyphsCaption")}</span>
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
              {tUi("qrModalTitle", { plaqueNumber: plaque.plaqueNumber })}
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
              {tUi("qrModalDesc")}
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
                  <span>{tUi("qrCopied")}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>{tUi("copyQrLink")}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </SplitSectionLayout>
  );
}
