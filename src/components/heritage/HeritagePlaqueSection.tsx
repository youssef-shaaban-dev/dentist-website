"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useLanguage, type Locale } from "@/i18n/IntlProviderWrapper";
import { QrCode, Check, Share2, X, Globe } from "lucide-react";

interface PlaqueData {
  id: string;
  plaqueNumber: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  hieroglyphsText: string;
  translation: string;
}

interface HeritagePlaqueSectionProps {
  plaque: PlaqueData;
  isFirst: boolean;
}

const LANG_TABS: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "fr", label: "Français" },
  { code: "ru", label: "Русский" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "pl", label: "Polski" },
  { code: "cs", label: "Čeština" },
];

function PlaqueInscriptionCard({
  inscriptionLabel,
  hieroglyphsText,
  idPrefix,
  enlarged = false,
}: {
  inscriptionLabel: string;
  hieroglyphsText: string;
  idPrefix: string;
  enlarged?: boolean;
}) {
  const glyphLines = hieroglyphsText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="relative w-full p-[2px] bg-gradient-to-br from-[#F6E29F] via-[#C8A232] to-[#7A5410] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      <div
        className={`relative w-full bg-[radial-gradient(circle_at_50%_32%,#19478E_0%,#0B2860_55%,#05153A_100%)] text-center overflow-hidden ${
          enlarged ? "px-6 py-10 sm:px-12 sm:py-14" : "px-5 py-7 sm:px-8 sm:py-9"
        }`}
      >
        {/* Inner Metallic Gold Frame */}
        <div className="absolute inset-2 border border-[#DFBF57]/70 pointer-events-none" />

        {/* Large Metallic Pharaonic Lotus Corner Fans */}
        {[
          "top-2 left-2",
          "top-2 right-2 -scale-x-100",
          "bottom-2 left-2 -scale-y-100",
          "bottom-2 right-2 scale-[-1]",
        ].map((pos, idx) => (
          <svg
            key={idx}
            aria-hidden="true"
            viewBox="0 0 64 64"
            className={`absolute ${pos} w-11 h-11 sm:w-14 sm:h-14 pointer-events-none`}
          >
            <defs>
              <linearGradient
                id={`${idPrefix}-lotus-${idx}`}
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#FFF2B2" />
                <stop offset="45%" stopColor="#DFBF57" />
                <stop offset="100%" stopColor="#8C5D11" />
              </linearGradient>
            </defs>
            <path
              d="M 0,0 C 24,0 38,9 41,24 C 26,21 15,14 0,0 Z"
              fill={`url(#${idPrefix}-lotus-${idx})`}
            />
            <path
              d="M 0,0 C 0,24 9,38 24,41 C 21,26 14,15 0,0 Z"
              fill={`url(#${idPrefix}-lotus-${idx})`}
            />
            <path
              d="M 0,0 C 15,12 24,20 27,27 C 19,24 11,15 0,0 Z"
              fill="#FFF5C8"
              opacity="0.78"
            />
          </svg>
        ))}

        {/* Top Tilted Egyptian Lotus Crest (matching reference) */}
        <div className="relative z-10 flex justify-center mb-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 44"
            className="w-11 h-8 sm:w-12 sm:h-9 text-[#DFBF57] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Tilted lotus petals */}
            <path d="M12 18 C20 15 28 16 34 21 C26 24 18 22 12 18 Z" fill="#DFBF57" fillOpacity="0.22" />
            <path d="M15 10 C23 11 30 14 35 20" />
            <path d="M14 26 C22 26 29 24 35 21" />
            <path d="M18 14 L29 19 M18 22 L29 20" />
            {/* Curved stem */}
            <path d="M35 21 C43 21 48 25 47 32" strokeWidth="2.4" />
          </svg>
        </div>

        {/* Inscription Label */}
        <div className="relative z-10 text-[10px] sm:text-[11px] font-sans font-semibold tracking-[3.4px] uppercase text-[#FAF1DD]/95 mb-5 sm:mb-6">
          {inscriptionLabel}
        </div>

        {/* Embossed Gold Hieroglyphic Lines */}
        <div
          dir="ltr"
          className={`relative z-10 space-y-2 sm:space-y-2.5 select-all leading-[1.35] ${
            enlarged
              ? "text-[18px] sm:text-[26px] md:text-[32px]"
              : "text-[13.5px] sm:text-[19px] lg:text-[17px] xl:text-[20px]"
          }`}
          style={{
            filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.65))",
          }}
        >
          {glyphLines.map((line, i) => (
            <div
              key={i}
              className="whitespace-nowrap tracking-[0.02em] bg-gradient-to-b from-[#FFF3BA] via-[#E2BD52] to-[#A6791E] bg-clip-text text-transparent font-semibold"
              style={{
                WebkitTextStroke: "0.35px rgba(246, 226, 159, 0.55)",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Bottom Gold Hairline */}
        <div className="relative z-10 mt-6 sm:mt-7 mx-auto w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#E5C25C] to-transparent" />
      </div>
    </div>
  );
}

export function HeritagePlaqueSection({
  plaque,
  isFirst,
}: HeritagePlaqueSectionProps) {
  const tUi = useTranslations("heritagePage.ui");
  const { isRtl, locale, setLocale } = useLanguage();

  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === `#${plaque.id}`) {
      const startTimer = setTimeout(() => setIsHighlighted(true), 0);
      const endTimer = setTimeout(() => setIsHighlighted(false), 3500);
      return () => {
        clearTimeout(startTimer);
        clearTimeout(endTimer);
      };
    }
  }, [plaque.id]);

  const directUrl = `${origin}/${locale}/our-heritage#${plaque.id}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(
    directUrl
  )}&bgcolor=ffffff&color=0a234a&margin=12`;

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(directUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const inscriptionLabel = isFirst ? "INSCRIPTION I" : "INSCRIPTION II";

  const paragraphs = plaque.translation
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id={plaque.id}
      className={`relative w-full border-t border-[#d4ba8e]/70 scroll-mt-20 transition-all duration-500 ${
        isHighlighted ? "ring-2 ring-[#C8A232] ring-inset" : ""
      }`}
    >
      {/* ===================== MOBILE VIEW (< lg) — matches Our-Heritage-Mobile.html ===================== */}
      <div className="lg:hidden bg-[#FDF9EE] px-[5.6%] py-12 text-center">
        <div className="max-w-[520px] mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#be975e]" />
            <span className="text-[10px] font-sans font-bold tracking-[2.2px] uppercase text-[#885713]">
              {plaque.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#be975e]" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-[clamp(24px,6.95vw,36px)] leading-[1.15] tracking-[-0.015em] text-[#0a234a] mb-6">
            <span>{plaque.titleLead} </span>
            <span className="italic text-[#92601a]">{plaque.titleAccent}</span>
          </h2>

          {/* Clickable Royal Blue Hieroglyphic Card */}
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={tUi("exploreInscription")}
            className="w-full block cursor-zoom-in text-start"
          >
            <PlaqueInscriptionCard
              inscriptionLabel={inscriptionLabel}
              hieroglyphsText={plaque.hieroglyphsText}
              idPrefix={`mob-${plaque.id}`}
            />
          </button>

          {/* Tap to Enlarge Caption */}
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="mt-3 mb-7 text-[12px] font-sans tracking-[0.5px] text-[#885713] cursor-pointer hover:underline"
          >
            {tUi("tapToEnlarge")} &nbsp; ⤢
          </button>

          {/* Inline Language Selector */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-[#d4ba8e] pb-3 mb-4">
            {LANG_TABS.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLocale(lang.code)}
                className={`text-xs font-sans pb-1 transition-colors cursor-pointer border-b-2 ${
                  locale === lang.code
                    ? "text-[#885713] font-bold border-[#885713]"
                    : "text-[#0a234a]/70 border-transparent hover:text-[#0a234a]"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Translation Article */}
          <article className="text-start">
            <div className="flex items-center justify-between border-b border-[#d4ba8e] pb-2.5 mb-3.5">
              <span className="text-[10px] font-sans font-bold tracking-[2.2px] uppercase text-[#885713]">
                {tUi("translationHeading")}
              </span>
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1 text-[10px] font-sans font-bold uppercase tracking-wider text-[#0a234a]/75 hover:text-[#885713] cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{tUi("qrCodeBtn")}</span>
              </button>
            </div>

            <div className="space-y-3.5 font-serif text-[17px] leading-[1.6] text-[#0a234a]">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* ===================== DESKTOP VIEW (>= lg) — 50/50 Split ===================== */}
      <div className="hidden lg:grid grid-cols-2 items-stretch min-h-[470px]">
        {/* Plaque Card Half (Royal Blue) */}
        <div
          className={`relative flex items-center justify-center p-7 xl:p-10 bg-gradient-to-br from-[#082661] via-[#061D4A] to-[#031230] ${
            isFirst ? "order-1" : "order-2"
          }`}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={tUi("exploreInscription")}
            className="w-full max-w-[500px] cursor-zoom-in transition-transform duration-300 hover:scale-[1.015] text-start"
          >
            <PlaqueInscriptionCard
              inscriptionLabel={inscriptionLabel}
              hieroglyphsText={plaque.hieroglyphsText}
              idPrefix={`desk-${plaque.id}`}
            />
          </button>
        </div>

        {/* Editorial Translation Half (Parchment) */}
        <div
          className={`flex flex-col justify-center bg-[#FDF9EE] px-10 xl:px-16 py-10 ${
            isFirst ? "order-2" : "order-1"
          }`}
        >
          <div className="max-w-lg w-full mx-auto">
            {/* Eyebrow */}
            <div className="text-[11px] font-sans font-bold tracking-[2.4px] uppercase text-[#885713] mb-3">
              {plaque.eyebrow}
            </div>

            {/* Two-Line Editorial Serif Heading */}
            <h2 className="font-serif text-4xl xl:text-[46px] leading-[1.12] tracking-[-0.015em] text-[#0a234a] mb-6">
              <span className="block">{plaque.titleLead}</span>
              <span className="block italic text-[#92601a]">
                {plaque.titleAccent}
              </span>
            </h2>

            {/* Inline Language Tabs */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#d4ba8e] pb-2.5 mb-6">
              {LANG_TABS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLocale(lang.code)}
                  className={`text-sm font-sans pb-1.5 -mb-[11px] transition-colors cursor-pointer border-b-2 ${
                    locale === lang.code
                      ? "text-[#885713] font-bold border-[#885713]"
                      : "text-[#0a234a]/70 border-transparent hover:text-[#0a234a]"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Translation Paragraphs */}
            <div className="space-y-4 font-serif text-[17px] leading-[1.68] text-[#0a234a]/90 mb-8">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Footer Action Links */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-[0.8px] text-[#885713] hover:text-[#0a234a] transition-colors cursor-pointer"
              >
                <span>{tUi("exploreInscription")}</span>
                <span>{isRtl ? "↖" : "↗"}</span>
              </button>

              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4ba8e] text-xs font-sans font-semibold text-[#0a234a] hover:bg-[#FAF1DC] transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-[#885713]" />
                <span>{tUi("qrCodeBtn")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== INSCRIPTION ZOOM MODAL ===================== */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#030e24]/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#071d3c] border border-[#C8A232]/60 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#C8A232]/30 text-white">
              <span className="text-xs font-sans font-bold tracking-[2px] uppercase text-[#ffe0a0]">
                {plaque.eyebrow}
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-sans font-semibold cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-8 overflow-auto max-h-[85vh]">
              <PlaqueInscriptionCard
                inscriptionLabel={inscriptionLabel}
                hieroglyphsText={plaque.hieroglyphsText}
                idPrefix={`zoom-${plaque.id}`}
                enlarged
              />
            </div>
          </div>
        </div>
      )}

      {/* ===================== QR CODE MODAL ===================== */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#010C1F]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl bg-[#FDFBF7] border-2 border-[#C8A232] p-6 sm:p-8 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#012052]/10 text-[#012052] hover:bg-[#012052] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF1DD] border border-[#C8A232]/50 text-[#955904] text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>{locale.toUpperCase()}</span>
            </div>

            <h3 className="text-lg font-bold font-serif text-[#0a234a] mb-1">
              {tUi("qrModalTitle", { plaqueNumber: plaque.plaqueNumber })}
            </h3>
            <p className="text-xs text-[#2A3B56]/80 font-body mb-5">
              {tUi("qrModalDesc")}
            </p>

            <div className="mx-auto w-56 h-56 p-3 rounded-2xl bg-white border-2 border-[#C8A232]/40 shadow-inner flex items-center justify-center mb-5">
              {origin && (
                <img
                  src={qrImageUrl}
                  alt={`QR Code for ${plaque.plaqueNumber}`}
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full py-3 px-4 rounded-xl bg-[#0a234a] text-[#ffe0a0] font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
              <span>{copied ? tUi("qrCopied") : tUi("copyQrLink")}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
