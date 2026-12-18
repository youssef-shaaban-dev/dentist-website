"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import FooterBranches, { BranchItem } from "./FooterBranches";
// import { FooterCredits } from "@/components/layout/FooterCredits";

const BRANCHES: BranchItem[] = [
  {
    id: "hurghada",
    phone: "01122208262",
    tel: "+201122208262",
  },
  {
    id: "zayed",
    phone: "01114159449",
    tel: "+201114159449",
  },
  {
    id: "giza",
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
      className="relative bg-gradient-to-b from-[#041538] via-[#020E28] to-[#010817] text-white pt-16 pb-12 border-t-2 border-[#DFBF57]/45 overflow-x-clip"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Top Centered Pharaonic Lotus Crest */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#041538] border border-[#DFBF57]/55 shadow-[0_0_20px_rgba(223,191,87,0.3)] flex items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 28"
          className="w-7 h-5 text-[#DFBF57]"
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

      {/* Pharaonic Lotus Fan Corner Ornaments */}
      {[
        "top-3 left-3",
        "top-3 right-3 -scale-x-100",
        "bottom-3 left-3 -scale-y-100",
        "bottom-3 right-3 scale-[-1]",
      ].map((pos, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 48 48"
          className={`absolute ${pos} w-9 h-9 sm:w-12 sm:h-12 pointer-events-none opacity-65 z-10`}
        >
          <defs>
            <linearGradient id={`footer-lotus-${idx}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6E29F" />
              <stop offset="50%" stopColor="#DFBF57" />
              <stop offset="100%" stopColor="#955904" />
            </linearGradient>
          </defs>
          <path d="M 2,2 C 18,2 28,8 30,18 C 20,16 12,12 2,2 Z" fill={`url(#footer-lotus-${idx})`} />
          <path d="M 2,2 C 2,18 8,28 18,30 C 16,20 12,12 2,2 Z" fill={`url(#footer-lotus-${idx})`} />
          <path d="M 2,2 C 12,10 18,16 20,20 C 14,18 8,12 2,2 Z" fill="#F6E29F" opacity="0.65" />
        </svg>
      ))}

      {/* Subtle Background Gold Glow & Royal Arcs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C8A232]/12 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#012968]/45 rounded-full blur-[140px]" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="hidden md:block absolute inset-0 w-full h-full opacity-25"
        >
          <path
            d="M 0,30 C 95,110 95,210 0,290"
            fill="none"
            stroke="#DFBF57"
            strokeWidth="1.2"
          />
          <path
            d="M 0,60 C 65,120 65,200 0,260"
            fill="none"
            stroke="#C8A232"
            strokeWidth="0.8"
          />
          <path
            d="M 1440,30 C 1345,110 1345,210 1440,290"
            fill="none"
            stroke="#DFBF57"
            strokeWidth="1.2"
          />
          <path
            d="M 1440,60 C 1375,120 1375,200 1440,260"
            fill="none"
            stroke="#C8A232"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C8A232]/20">
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 flex flex-col min-w-0">
            <Link href={`/${locale}`} className="flex items-center gap-3.5 mb-4 group">
              <div className="relative h-14 sm:h-16 aspect-[6/5] shrink-0">
                <Image
                  src="/logo.webp"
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/60 font-body">
          <p>{t("legal")}</p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/clinics`} className="hover:text-gold-bright transition-colors">
              {t("links.clinics")}
            </Link>
            <Link href={`/${locale}/for-dentists`} className="hover:text-gold-bright transition-colors">
              {t("links.forDentists")}
            </Link>
            <Link href={`/${locale}/privacy-policy`} className="hover:text-gold-bright transition-colors">
              {t("links.privacy")}
            </Link>
          </div>
        </div>

        {/* Crafted & Agency Credits (Commented for later use) */}
        {/* <FooterCredits /> */}
      </div>
    </footer>
  );
}