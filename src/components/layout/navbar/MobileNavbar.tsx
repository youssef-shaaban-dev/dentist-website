"use client";

import React, { useState, useRef, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Locale } from "@/i18n/IntlProviderWrapper";
import { Globe, Menu, X, CalendarCheck, ChevronDown } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  isCurrent: boolean;
}

interface LanguageOption {
  code: Locale;
  label: string;
}

interface MobileNavbarProps {
  locale: Locale;
  isRtl: boolean;
  effectiveScrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  languages: LanguageOption[];
  primaryLinks: NavItem[];
  labLinks: NavItem[];
  heritageLink: NavItem;
  onSelectLocale: (code: Locale) => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

const emptySubscribe = () => () => {};

export default function MobileNavbar({
  locale,
  isRtl,
  effectiveScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  languages,
  primaryLinks,
  labLinks,
  heritageLink,
  onSelectLocale,
  onLinkClick,
}: MobileNavbarProps) {
  const tNav = useTranslations("nav");
  const [mobileLangMenuOpen, setMobileLangMenuOpen] = useState(false);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        mobileLangRef.current &&
        !mobileLangRef.current.contains(event.target as Node)
      ) {
        setMobileLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const drawerContent = mobileMenuOpen ? (
    <div
      className="fixed inset-x-0 top-[68px] sm:top-[76px] bottom-0 z-40 xl:hidden bg-[#FDFBF7] text-[#012968] border-t border-[#C8A232]/40 overflow-y-auto px-5 py-6 shadow-2xl"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <nav className="flex flex-col gap-1.5 max-w-lg mx-auto" aria-label="Mobile Navigation">
        {primaryLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={(e) => onLinkClick(e, link.href)}
            className={`text-sm font-semibold py-3 border-b border-[#C8A232]/20 font-body flex items-center justify-between cursor-pointer transition-colors ${
              link.isCurrent
                ? "text-[#955904] font-bold"
                : "text-[#012968] hover:text-[#955904]"
            }`}
          >
            <span>{link.label}</span>
            <span className="text-xs text-[#955904]">{isRtl ? "←" : "→"}</span>
          </Link>
        ))}

        {/* Dental Laboratory Section */}
        <div className="py-2.5 border-b border-[#C8A232]/20">
          <div className="text-xs font-bold uppercase tracking-wider text-[#955904] mb-2">
            {tNav("dentalLab")}
          </div>
          <div className="flex flex-col gap-1.5 px-2">
            {labLinks.map((sublink) => (
              <Link
                key={sublink.href}
                href={sublink.href}
                onClick={(e) => onLinkClick(e, sublink.href)}
                className={`text-sm py-2 flex items-center justify-between cursor-pointer transition-colors ${
                  sublink.isCurrent
                    ? "text-[#955904] font-bold"
                    : "text-[#012968]/90 hover:text-[#955904]"
                }`}
              >
                <span>• {sublink.label}</span>
                <span className="text-xs text-[#955904]">{isRtl ? "←" : "→"}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Our Heritage */}
        <Link
          href={heritageLink.href}
          onClick={(e) => onLinkClick(e, heritageLink.href)}
          className={`text-sm font-semibold py-3 border-b border-[#C8A232]/20 font-body flex items-center justify-between cursor-pointer transition-colors ${
            heritageLink.isCurrent
              ? "text-[#955904] font-bold"
              : "text-[#012968] hover:text-[#955904]"
          }`}
        >
          <span>{heritageLink.label}</span>
          <span className="text-xs text-[#955904]">{isRtl ? "←" : "→"}</span>
        </Link>

        {/* Booking CTA */}
        <div className="pt-4">
          <Link
            href={`/${locale}/clinics#booking`}
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-center text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-white shrink-0" />
            <span>{tNav("bookConsultation")}</span>
          </Link>
        </div>
      </nav>
    </div>
  ) : null;

  return (
    <>
      <div className="flex flex-1 items-center justify-between xl:hidden min-w-0">
        {/* Centered Language Dropdown between Brand and Menu Button */}
        <div className="flex-1 flex items-center justify-center min-w-0 px-2">
          <div ref={mobileLangRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMobileLangMenuOpen((prev) => !prev)}
              aria-expanded={mobileLangMenuOpen}
              aria-label="Select Language"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-bold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                effectiveScrolled
                  ? "border-[#C8A232]/50 text-[#012968] bg-white/90"
                  : "border-white/30 text-white bg-black/30 backdrop-blur-md"
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#DFBF57] shrink-0" />
              <span>{locale}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#DFBF57] transition-transform duration-200 ${
                  mobileLangMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileLangMenuOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-36 rounded-xl border border-[#C8A232]/35 bg-white text-[#012968] p-1.5 shadow-[0_15px_35px_rgba(2,34,86,0.2)] z-50">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onSelectLocale(item.code);
                      setMobileLangMenuOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                      locale === item.code
                        ? "bg-[#C8A232]/15 text-[#955904] font-bold"
                        : "text-[#012968]/85 hover:bg-[#F9EDD7] hover:text-[#955904]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] uppercase font-mono font-bold text-[#955904]">
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Hamburger / Close Button */}
        <button
          type="button"
          onClick={() => {
            setMobileLangMenuOpen(false);
            setMobileMenuOpen((prev) => !prev);
          }}
          className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
            effectiveScrolled
              ? "text-[#012968] hover:bg-[#F9EDD7]"
              : "text-white hover:bg-white/20 bg-black/25 backdrop-blur-md"
          }`}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mounted && typeof document !== "undefined" && drawerContent
        ? createPortal(drawerContent, document.body)
        : null}
    </>
  );
}