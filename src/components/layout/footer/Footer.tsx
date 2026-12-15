"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import FooterBranches, { BranchItem } from "./FooterBranches";
// import { FooterCredits } from "@/components/layout/FooterCredits";

const BRANCHES: BranchItem[] = [
  {
    id: "hurghada",
    name: "Hurghada",
    nameAr: "الغردقة",
    address: "Al Kawthar, Metro St.",
    addressAr: "الكوثر، شارع مترو",
    phone: "01122208262",
    tel: "+201122208262",
  },
  {
    id: "zayed",
    name: "Beverly Hills — Sheikh Zayed",
    nameAr: "بيفرلي هيلز — الشيخ زايد",
    address: "Icon Mall, Gate 9",
    addressAr: "أيكون مول، بوابة 9",
    phone: "01114159449",
    tel: "+201114159449",
  },
  {
    id: "giza",
    name: "Pyramids Road — Giza",
    nameAr: "طريق الأهرامات — الجيزة",
    address: "El Taawun, Haram St.",
    addressAr: "التعاون، شارع الهرم",
    phone: "01124336636",
    tel: "+201124336636",
  },
];

export default function Footer() {
  const t = useTranslations("footer");
  const tBrand = useTranslations("brand");
  const tNav = useTranslations("nav");
  const { isRtl, locale } = useLanguage();

  const quickLinks = [
    { href: `/${locale}`, label: tNav("home") },
    { href: `/${locale}/treatments`, label: tNav("treatments") },
    { href: `/${locale}/clinics`, label: t("links.clinics") },
    { href: `/${locale}/aligners`, label: tNav("aligners") },
    { href: `/${locale}/laboratory`, label: tNav("ourLab") },
    { href: `/${locale}/for-dentists`, label: t("links.forDentists") },
    { href: `/${locale}/our-heritage`, label: tNav("ourHeritage") },
  ];

  return (
    <footer
      className="relative bg-[#020B1D] text-white pt-16 pb-12 border-t border-[#C8A232]/40 overflow-x-clip"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Background Subtle Gold Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C8A232]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#012968]/40 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C8A232]/20">
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 flex flex-col min-w-0">
            <Link href={`/${locale}`} className="flex items-center gap-3.5 mb-4 group">
              <div className="relative h-14 sm:h-16 aspect-[6/5] shrink-0">
                <Image
                  src="/logo.png"
                  alt="Magnificent Smile Group"
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-[0_2px_10px_rgba(200,162,50,0.35)]"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-xl font-bold tracking-wider text-white truncate">
                  {tBrand("name")}
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#DFBF57] truncate">
                  {t("tagline")}
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed mb-4 max-w-md font-body">
              {t("manifesto")}
            </p>
          </div>

          {/* Navigation Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col min-w-0">
            <h4 className="text-xs font-bold font-display uppercase tracking-wider mb-4 text-[#DFBF57]">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FDFBF7]/80 font-body">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFBF57] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Hotline (4 cols) */}
          <FooterBranches branches={BRANCHES} />
        </div>

        {/* Bottom Bar: Legal & Quick Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FDFBF7]/60 font-body">
          <p>{t("legal")}</p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/clinics`} className="hover:text-[#DFBF57] transition-colors">
              {t("links.clinics")}
            </Link>
            <Link href={`/${locale}/for-dentists`} className="hover:text-[#DFBF57] transition-colors">
              {t("links.forDentists")}
            </Link>
          </div>
        </div>

        {/* Crafted & Agency Credits (Commented for later use) */}
        {/* <FooterCredits /> */}
      </div>
    </footer>
  );
}