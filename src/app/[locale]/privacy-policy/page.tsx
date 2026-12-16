"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionLayout } from "@/components/ui/SplitSectionLayout";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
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
} from "lucide-react";

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  items: string[];
  outro: string;
}

export default function PrivacyPolicyPage() {
  const t = useTranslations("privacyPolicy");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const sections = (t.raw("sections") as PrivacySection[]) ?? [];

  return (
    <>
      {/* SECTION 1: HERO (SplitSectionLayout matching site pages) */}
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

            <span className="text-xs font-mono font-bold text-[#DFBF57] mb-4">
              {t("lastUpdated")}
            </span>

            <p className="text-sm sm:text-base text-[#FAF1DD]/90 font-body leading-relaxed mb-3 max-w-xl mx-auto text-center">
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
          <div className="w-full max-w-lg rounded-3xl overflow-hidden bg-[#03112E]/95 border-2 border-[#C8A232]/70 shadow-[0_16px_45px_rgba(1,32,82,0.65)] mx-auto p-6 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#C8A232]/30">
              <div className="w-11 h-11 rounded-xl bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold font-display text-white">
                  {t("heroCardTitle")}
                </h2>
                <p className="text-xs text-[#FAF1DD]/75 font-body mt-0.5">
                  {t("heroCardDesc")}
                </p>
              </div>
            </div>

            <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#DFBF57] mb-3">
              {t("quickNavTitle")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pe-1">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-[#DFBF57]/15 border border-[#C8A232]/25 hover:border-[#DFBF57]/60 text-xs text-[#FAF1DD] hover:text-white transition-all"
                >
                  <span className="font-mono font-bold text-[#DFBF57] text-[11px] shrink-0">
                    {sec.number}
                  </span>
                  <span className="truncate font-body">{sec.title}</span>
                </a>
              ))}
            </div>
          </div>
        }
      />

      {/* SECTION 2: FULL PRIVACY POLICY CONTENT */}
      <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl">
        <SplitSectionBackground inverted={!isRtl} waveVariant="B" />

        <div className="max-w-5xl mx-auto relative z-10 space-y-6">
          {sections.map((sec) => {
            const isContact = sec.id === "contact-us";
            return (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 rounded-3xl bg-white/95 border border-[#C8A232]/40 shadow-md hover:shadow-xl transition-shadow p-6 sm:p-8 backdrop-blur-xs"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#C8A232]/25">
                  <span className="w-9 h-9 rounded-xl bg-[#012052] text-[#DFBF57] font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-[#C8A232]/60 shadow-xs">
                    {sec.number}
                  </span>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold font-display text-[#0F266A]">
                    {sec.title}
                  </h2>
                </div>

                {sec.paragraphs.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-[#2A3B56] font-body leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {sec.items.length > 0 && (
                  <ul className="space-y-2.5 mb-4">
                    {sec.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#0F266A] font-body leading-relaxed"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#FAF1DC] border border-[#C8A232]/50 text-[#955904] flex items-center justify-center shrink-0 mt-0.5">
                          {isContact ? (
                            idx === 0 ? (
                              <Globe className="w-3 h-3" />
                            ) : idx === sec.items.length - 1 && item.includes("@") ? (
                              <Mail className="w-3 h-3" />
                            ) : (
                              <PhoneCall className="w-3 h-3" />
                            )
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.outro && (
                  <p className="text-xs sm:text-sm text-[#2A3B56]/90 font-body leading-relaxed pt-3 border-t border-[#C8A232]/20">
                    {sec.outro}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
