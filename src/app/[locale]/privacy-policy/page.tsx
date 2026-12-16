"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import {
  ShieldCheck,
  Lock,
  CalendarCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  PhoneCall,
  Globe,
  Mail,
  FileText,
  Scale,
  EyeOff,
} from "lucide-react";

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  items: string[];
  outro: string;
}

interface PrivacyPillar {
  title: string;
  desc: string;
}

const PILLAR_ICONS = [ShieldCheck, EyeOff, Lock, Scale];

function getContactHref(item: string): string | null {
  const emailMatch = item.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) return `mailto:${emailMatch[0]}`;
  const phoneMatch = item.match(/\+\d[\d\s]+/);
  if (phoneMatch) return `tel:${phoneMatch[0].replace(/\s+/g, "")}`;
  if (item.includes("magnificentsmilegroup.com")) return "https://www.magnificentsmilegroup.com";
  return null;
}

function PolicyCard({
  sec,
  variant,
}: {
  sec: PrivacySection;
  variant: "gold" | "dark";
}) {
  const isDark = variant === "dark";
  const isContact = sec.id === "contact-us";

  return (
    <article
      id={sec.id}
      className={`scroll-mt-28 w-full max-w-xl mx-auto h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
        isDark
          ? "bg-[#011638]/80 backdrop-blur-md border border-[#DFBF57]/35 text-white shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
          : "bg-white/95 border-2 border-[#C8A232]/75 text-[#0F266A] shadow-[0_15px_40px_rgba(0,0,0,0.35)] backdrop-blur-xs"
      }`}
    >
      <div>
        <div
          className={`flex items-center gap-3 mb-4 pb-3 border-b ${
            isDark ? "border-[#DFBF57]/30" : "border-[#955904]/25"
          }`}
        >
          <span
            className={`w-9 h-9 rounded-xl font-mono font-bold text-xs flex items-center justify-center shrink-0 border shadow-xs ${
              isDark
                ? "bg-[#DFBF57] text-[#020B1D] border-[#F6E29F]"
                : "bg-[#012052] text-[#DFBF57] border-[#955904]/50"
            }`}
          >
            {sec.number}
          </span>
          <h2
            className={`text-lg sm:text-xl font-bold font-display leading-snug ${
              isDark ? "text-white" : "text-[#012052]"
            }`}
          >
            {sec.title}
          </h2>
        </div>

        {sec.paragraphs.length > 0 && (
          <div className="space-y-3 mb-4">
            {sec.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={`text-xs sm:text-sm font-body leading-relaxed ${
                  isDark ? "text-[#FAF1DD]/90" : "text-[#1E2F4D]"
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        )}

        {sec.items.length > 0 && (
          <ul className="space-y-2.5 mb-4">
            {sec.items.map((item, idx) => {
              const href = isContact ? getContactHref(item) : null;
              const isEmail = item.includes("@");
              const iconEl = isContact ? (
                idx === 0 ? (
                  <Globe className="w-3.5 h-3.5" />
                ) : isEmail ? (
                  <Mail className="w-3.5 h-3.5" />
                ) : (
                  <PhoneCall className="w-3.5 h-3.5" />
                )
              ) : (
                <CheckCircle2 className="w-3 h-3" />
              );

              return (
                <li
                  key={idx}
                  className={`flex items-start gap-2.5 text-xs sm:text-sm font-body leading-relaxed ${
                    isDark ? "text-white" : "text-[#012052]"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      isDark
                        ? "bg-[#DFBF57]/15 border-[#DFBF57]/50 text-[#DFBF57]"
                        : "bg-[#012052]/10 border-[#955904]/40 text-[#955904]"
                    }`}
                  >
                    {iconEl}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`underline underline-offset-4 transition-colors font-medium break-all sm:break-normal ${
                        isDark
                          ? "hover:text-[#DFBF57] decoration-[#DFBF57]/40"
                          : "text-[#012052] hover:text-[#955904] decoration-[#955904]/45"
                      }`}
                    >
                      {item}
                    </a>
                  ) : (
                    <span>{item}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {sec.outro && (
        <p
          className={`text-xs font-body leading-relaxed pt-3 mt-2 border-t ${
            isDark
              ? "text-[#FAF1DD]/80 border-[#DFBF57]/25"
              : "text-[#1E2F4D]/90 border-[#955904]/20"
          }`}
        >
          {sec.outro}
        </p>
      )}
    </article>
  );
}

export default function PrivacyPolicyPage() {
  const t = useTranslations("privacyPolicy");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const sections = (t.raw("sections") as PrivacySection[]) ?? [];
  const pillars = (t.raw("pillars") as PrivacyPillar[]) ?? [];

  const sectionPairs: [PrivacySection, PrivacySection | undefined][] = [];
  for (let i = 0; i < sections.length; i += 2) {
    sectionPairs.push([sections[i], sections[i + 1]]);
  }

  return (
    <>
      {/* SECTION 1: HERO */}
      <SplitSectionLayout
        waveVariant="A"
        mobileOrder="royalblue-first"
        parchmentContent={
          <div className="w-full max-w-xl mx-auto flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-3xl bg-[#011638]/85 backdrop-blur-md border border-[#DFBF57]/35 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#DFBF57]/50 bg-[#012052]/90 shadow-xs mb-4 w-fit mx-auto">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DFBF57]" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#DFBF57] font-mono">
                {t("badge")}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display text-white leading-[1.25] mb-3 text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {t("title")}
            </h1>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFBF57]/15 border border-[#DFBF57]/40 text-xs font-mono font-bold text-[#DFBF57] mb-5">
              <FileText className="w-3.5 h-3.5" />
              <span>{t("lastUpdated")}</span>
            </span>

            <p className="text-sm sm:text-base text-[#FAF1DD]/95 font-body leading-relaxed mb-3 max-w-xl mx-auto text-center">
              {t("intro1")}
            </p>

            <p className="text-xs sm:text-sm text-[#FAF1DD]/80 font-body leading-relaxed mb-7 max-w-xl mx-auto text-center">
              {t("intro2")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${locale}/clinics#booking`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(200,162,50,0.35)] hover:shadow-[0_8px_30px_rgba(200,162,50,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-white" />
                <span>{t("contactBtn")}</span>
                <ArrowIcon className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>
        }
        royalBlueContent={
          <div className="w-full max-w-lg rounded-3xl overflow-hidden bg-gradient-to-br from-[#03112E] via-[#051840] to-[#020B1D] border-2 border-[#C8A232]/70 shadow-[0_16px_45px_rgba(1,32,82,0.65)] mx-auto p-6 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#C8A232]/30">
              <div className="w-11 h-11 rounded-xl bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold font-display text-white">
                  {t("heroCardTitle")}
                </h2>
                <p className="text-xs text-[#FAF1DD]/75 font-body mt-0.5 leading-relaxed">
                  {t("heroCardDesc")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-[#DFBF57]/25 hover:border-[#DFBF57]/70 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#DFBF57]/15 border border-[#DFBF57]/40 text-[#DFBF57] flex items-center justify-center mb-2">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold font-display text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] text-[#FAF1DD]/75 font-body leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        }
      />

      {/* PAIRED PRIVACY SECTIONS: 1 & 2, 3 & 4, 5 & 6, ... WITH CONTINUOUS S-CURVE */}
      {sectionPairs.map(([leftSec, rightSec], pairIdx) => (
        <SplitSectionLayout
          key={leftSec.id}
          waveVariant={pairIdx % 2 === 0 ? "B" : "A"}
          mobileOrder="parchment-first"
          alignItems="stretch"
          className="relative w-full py-12 sm:py-16 lg:py-20 px-0 overflow-hidden z-20 shadow-2xl"
          parchmentContent={<PolicyCard sec={leftSec} variant="dark" />}
          royalBlueContent={
            rightSec ? <PolicyCard sec={rightSec} variant="gold" /> : <div />
          }
        />
      ))}
    </>
  );
}
