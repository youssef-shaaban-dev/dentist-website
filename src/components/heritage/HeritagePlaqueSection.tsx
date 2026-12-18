"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useLanguage, type Locale } from "@/i18n/IntlProviderWrapper";
import { QrCode } from "lucide-react";
import { PlaqueInscriptionCard } from "./PlaqueInscriptionCard";
import { PlaqueZoomModal, PlaqueQrModal } from "./PlaqueModals";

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
      {/* ===================== MOBILE VIEW (< lg) ===================== */}
      <div className="lg:hidden bg-[#FDF9EE] px-[5.6%] py-12 text-center">
        <div className="max-w-[520px] mx-auto">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#be975e]" />
            <span className="text-[10px] font-sans font-bold tracking-[2.2px] uppercase text-[#885713]">
              {plaque.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#be975e]" />
          </div>

          <h2 className="font-serif text-[clamp(24px,6.95vw,36px)] leading-[1.15] tracking-[-0.015em] text-[#0a234a] mb-6">
            <span>{plaque.titleLead} </span>
            <span className="italic text-[#92601a]">{plaque.titleAccent}</span>
          </h2>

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

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="mt-3 mb-7 text-[12px] font-sans tracking-[0.5px] text-[#885713] cursor-pointer hover:underline"
          >
            {tUi("tapToEnlarge")} &nbsp; ⤢
          </button>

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

      {/* ===================== DESKTOP VIEW (>= lg) ===================== */}
      <div className="hidden lg:grid grid-cols-2 items-stretch min-h-[470px]">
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

        <div
          className={`flex flex-col justify-center bg-[#FDF9EE] px-10 xl:px-16 py-10 ${
            isFirst ? "order-2" : "order-1"
          }`}
        >
          <div className="max-w-lg w-full mx-auto">
            <div className="text-[11px] font-sans font-bold tracking-[2.4px] uppercase text-[#885713] mb-3">
              {plaque.eyebrow}
            </div>

            <h2 className="font-serif text-4xl xl:text-[46px] leading-[1.12] tracking-[-0.015em] text-[#0a234a] mb-6">
              <span className="block">{plaque.titleLead}</span>
              <span className="block italic text-[#92601a]">
                {plaque.titleAccent}
              </span>
            </h2>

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

            <div className="space-y-4 font-serif text-[17px] leading-[1.68] text-[#0a234a]/90 mb-8">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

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

      {zoomOpen && (
        <PlaqueZoomModal
          eyebrow={plaque.eyebrow}
          inscriptionLabel={inscriptionLabel}
          hieroglyphsText={plaque.hieroglyphsText}
          idPrefix={`zoom-${plaque.id}`}
          onClose={() => setZoomOpen(false)}
        />
      )}

      {qrModalOpen && (
        <PlaqueQrModal
          locale={locale}
          plaqueNumber={plaque.plaqueNumber}
          modalTitle={tUi("qrModalTitle", { plaqueNumber: plaque.plaqueNumber })}
          modalDesc={tUi("qrModalDesc")}
          copiedLabel={tUi("qrCopied")}
          copyLabel={tUi("copyQrLink")}
          copied={copied}
          origin={origin}
          qrImageUrl={qrImageUrl}
          onCopy={handleCopyLink}
          onClose={() => setQrModalOpen(false)}
        />
      )}
    </section>
  );
}
