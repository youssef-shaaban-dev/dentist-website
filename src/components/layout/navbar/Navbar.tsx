"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLanguage, Locale } from "@/i18n/IntlProviderWrapper";
import { useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { Globe, ChevronDown, CalendarCheck } from "lucide-react";
import MobileNavbar, { NavItem } from "./MobileNavbar";

const LANGUAGES: { code: Locale; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
  { code: "pl", label: "Polski" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "cs", label: "Čeština" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, isRtl } = useLanguage();
  const lenis = useLenis();
  const tNav = useTranslations("nav");

  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [labDropdownOpen, setLabDropdownOpen] = useState(false);

  const labDropdownRef = useRef<HTMLDivElement>(null);
  const desktopLangRef = useRef<HTMLDivElement>(null);
  const labCloseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleLabMouseEnter = () => {
    if (labCloseTimeoutRef.current) {
      clearTimeout(labCloseTimeoutRef.current);
      labCloseTimeoutRef.current = null;
    }
    setLabDropdownOpen(true);
  };

  const handleLabMouseLeave = () => {
    if (labCloseTimeoutRef.current) {
      clearTimeout(labCloseTimeoutRef.current);
    }
    labCloseTimeoutRef.current = setTimeout(() => {
      setLabDropdownOpen(false);
    }, 250);
  };

  const isHome = pathname === `/${locale}` || pathname === "/";
  const effectiveScrolled = scrolled || !isHome;

  // GSAP Observer: Smart direction & velocity detection for navbar hide/show
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, Observer);

    const obs = Observer.create({
      target: window,
      type: "wheel,touch,scroll",
      onChangeY: (self) => {
        const top = window.scrollY;
        if (top > 160 && self.deltaY > 15) {
          setNavVisible(false);
        } else if (self.deltaY < -8 || top < 80) {
          setNavVisible(true);
        }
      },
    });

    return () => obs.kill();
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const top = window.scrollY;
          setScrolled((prev) => {
            if (!prev && top > 50) return true;
            if (prev && top < 15) return false;
            return prev;
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (labDropdownRef.current && !labDropdownRef.current.contains(target)) {
        setLabDropdownOpen(false);
      }
      if (desktopLangRef.current && !desktopLangRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const primaryLinks: NavItem[] = [
    { href: `/${locale}`, label: tNav("home"), isCurrent: isHome },
    {
      href: `/${locale}/treatments`,
      label: tNav("treatments"),
      isCurrent: pathname === `/${locale}/treatments`,
    },
    {
      href: `/${locale}/clinics`,
      label: tNav("clinics"),
      isCurrent: pathname === `/${locale}/clinics`,
    },
    {
      href: `/${locale}/aligners`,
      label: tNav("aligners"),
      isCurrent: pathname === `/${locale}/aligners`,
    },
  ];

  const heritageLink: NavItem = {
    href: `/${locale}/our-heritage`,
    label: tNav("ourHeritage"),
    isCurrent: pathname === `/${locale}/our-heritage`,
  };

  const labLinks: NavItem[] = [
    {
      href: `/${locale}/laboratory`,
      label: tNav("ourLab"),
      isCurrent: pathname === `/${locale}/laboratory`,
    },
    {
      href: `/${locale}/for-dentists`,
      label: tNav("forDentists"),
      isCurrent: pathname === `/${locale}/for-dentists`,
    },
  ];

  const isLabActive =
    pathname === `/${locale}/laboratory` || pathname === `/${locale}/for-dentists`;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    setLabDropdownOpen(false);
    setLangMenuOpen(false);

    if (href === pathname && !href.includes("#")) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { duration: 1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full max-w-full transition-transform duration-300 ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Background Layer 1: Elegant Deep Navy Glass (Unscrolled State) */}
      <div
        className={`absolute inset-0 bg-[#020B1D]/90 backdrop-blur-md lg:backdrop-blur-none border-b border-[#C8A232]/30 shadow-md transition-opacity duration-300 pointer-events-none -z-10 ${
          effectiveScrolled ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Background Layer 2: Antique Warm Parchment Glass (Scrolled State) */}
      <div
        className={`absolute inset-0 bg-[#FAF1DC]/98 backdrop-blur-md lg:backdrop-blur-none border-b border-[#C8A232]/40 shadow-[0_4px_30px_rgba(2,34,86,0.08)] transition-opacity duration-300 pointer-events-none -z-10 ${
          effectiveScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="max-w-380 w-full mx-auto px-3 sm:px-5 2xl:px-6 py-2">
        <div className="flex items-center justify-between gap-2 2xl:gap-3 min-w-0">
          {/* Brand Logo + Golden Title Beside Logo */}
          <Link
            href={`/${locale}`}
            onClick={(e) => handleLinkClick(e, `/${locale}`)}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none cursor-pointer py-0.5 shrink-0"
            aria-label="Magnificent Smile Group"
          >
            <div className="relative h-12 sm:h-14 md:h-14 2xl:h-16 w-12 sm:w-14 md:w-14 2xl:w-16 shrink-0 transition-all duration-300 group-hover:scale-105">
              <Image
                src="/logo.webp"
                alt="Magnificent Smile Dental Clinic"
                fill
                sizes="(max-width: 640px) 56px, 64px"
                className={`object-contain transition-opacity duration-300 drop-shadow-[0_4px_18px_rgba(223,191,87,0.75)] brightness-105 ${
                  effectiveScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
                priority
              />

              <Image
                src="/logo.webp"
                alt="Magnificent Smile Dental Clinic"
                fill
                sizes="(max-width: 640px) 56px, 64px"
                className={`object-contain transition-opacity duration-300 drop-shadow-[0_2px_10px_rgba(1,32,82,0.18)] ${
                  effectiveScrolled ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                priority
              />
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:block h-8 w-[1px] bg-gradient-to-b from-transparent via-[#C8A232] to-transparent shrink-0"
            />

            <div className="flex flex-col text-start leading-tight" dir="ltr">
              <span
                className={`font-serif text-xs sm:text-sm xl:text-[11px] 2xl:text-[15px] font-bold tracking-normal bg-gradient-to-r from-[#B68619] via-[#E8C558] to-[#9E6E0B] bg-clip-text text-transparent transition-all duration-300 whitespace-nowrap ${
                  effectiveScrolled
                    ? "drop-shadow-[0_1px_1px_rgba(149,89,4,0.12)]"
                    : "drop-shadow-[0_2px_10px_rgba(223,191,87,0.35)]"
                }`}
              >
                Magnificent Smile Group
              </span>
              <span
                className={`hidden 2xl:block text-[9px] tracking-[0.18em] uppercase font-semibold mt-0.5 transition-colors whitespace-nowrap ${
                  effectiveScrolled ? "text-[#012968]/80" : "text-[#DFBF57]/90"
                }`}
              >
                DENTAL CARE &amp; AESTHETICS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden xl:flex items-center justify-center gap-2 2xl:gap-3 px-1 shrink-0"
            aria-label="Main Navigation"
          >
            {primaryLinks.map((link) => {
              const isActive = link.isCurrent;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative text-[9.5px] 2xl:text-[11px] tracking-tight 2xl:tracking-normal uppercase font-semibold transition-colors py-1 group font-body whitespace-nowrap drop-shadow-sm cursor-pointer ${
                    isActive
                      ? "text-[#955904] font-bold"
                      : effectiveScrolled
                      ? "text-[#012968]/85 hover:text-[#955904]"
                      : "text-white/90 hover:text-[#DFBF57]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#DFBF57] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            {/* Dental Laboratory Dropdown */}
            <div
              ref={labDropdownRef}
              className="relative py-2 shrink-0"
              onMouseEnter={handleLabMouseEnter}
              onMouseLeave={handleLabMouseLeave}
            >
              <button
                type="button"
                onClick={() => setLabDropdownOpen((prev) => !prev)}
                className={`relative flex items-center gap-1 text-[9.5px] 2xl:text-[11px] tracking-tight 2xl:tracking-normal uppercase font-semibold transition-colors py-1 font-body whitespace-nowrap drop-shadow-sm cursor-pointer ${
                  isLabActive
                    ? "text-[#955904] font-bold"
                    : effectiveScrolled
                    ? "text-[#012968]/85 hover:text-[#955904]"
                    : "text-white/90 hover:text-[#DFBF57]"
                }`}
                aria-expanded={labDropdownOpen}
              >
                <span>{tNav("dentalLab")}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    labDropdownOpen ? "rotate-180" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#DFBF57] transition-all duration-300 ${
                    isLabActive ? "w-full" : "w-0"
                  }`}
                />
              </button>

              {labDropdownOpen && (
                <div
                  className={`absolute top-full -mt-0.5 w-52 rounded-xl border border-[#C8A232]/40 bg-white/98 backdrop-blur-xl p-2 shadow-[0_15px_35px_rgba(2,34,86,0.22)] z-50 animate-in fade-in-50 slide-in-from-top-2 duration-150 ${
                    isRtl ? "right-0" : "left-0"
                  }`}
                  onMouseEnter={handleLabMouseEnter}
                  onMouseLeave={handleLabMouseLeave}
                >
                  <div className="absolute -top-3 left-0 right-0 h-3" />
                  {labLinks.map((sublink) => (
                    <Link
                      key={sublink.href}
                      href={sublink.href}
                      onClick={(e) => handleLinkClick(e, sublink.href)}
                      className={`block px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                        sublink.isCurrent
                          ? "bg-[#C8A232]/15 text-[#955904] font-bold"
                          : "text-[#012968]/85 hover:bg-[#F9EDD7] hover:text-[#955904]"
                      }`}
                    >
                      {sublink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Our Heritage Last After Dental Laboratory */}
            <Link
              href={heritageLink.href}
              onClick={(e) => handleLinkClick(e, heritageLink.href)}
              className={`relative text-[9.5px] 2xl:text-[11px] tracking-tight 2xl:tracking-normal uppercase font-semibold transition-colors py-1 group font-body whitespace-nowrap drop-shadow-sm cursor-pointer ${
                heritageLink.isCurrent
                  ? "text-[#955904] font-bold"
                  : effectiveScrolled
                  ? "text-[#012968]/85 hover:text-[#955904]"
                  : "text-white/90 hover:text-[#DFBF57]"
              }`}
            >
              {heritageLink.label}
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#DFBF57] transition-all duration-300 ${
                  heritageLink.isCurrent ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          </nav>

          {/* Desktop Actions: Language Switcher & Book Consultation CTA */}
          <div className="hidden xl:flex items-center gap-2 2xl:gap-3 shrink-0">
            <div ref={desktopLangRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] 2xl:text-xs font-semibold shadow-sm transition-all focus:outline-none cursor-pointer whitespace-nowrap ${
                  effectiveScrolled
                    ? "border-[#C8A232]/40 bg-white/90 hover:bg-white text-[#012968]"
                    : "border-white/30 bg-black/30 hover:bg-black/45 text-white backdrop-blur-md"
                }`}
                aria-expanded={langMenuOpen}
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#DFBF57] shrink-0" />
                <span className="uppercase font-medium">{locale}</span>
                <span className="text-[10px] text-[#DFBF57]">▼</span>
              </button>

              {langMenuOpen && (
                <div
                  className={`absolute top-full mt-2 w-36 rounded-xl border border-[#C8A232]/30 bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_15px_35px_rgba(2,34,86,0.15)] z-50 ${
                    isRtl ? "left-0" : "right-0"
                  }`}
                >
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLocale(item.code);
                        setLangMenuOpen(false);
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

            <Link
              href={`/${locale}/clinics#booking`}
              className="relative group overflow-hidden px-2.5 py-1.5 2xl:px-3.5 2xl:py-2 rounded-full border border-[#C8A232]/80 bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] text-white font-bold text-[10px] 2xl:text-[11px] tracking-tight 2xl:tracking-wide uppercase shadow-[0_4px_20px_rgba(200,162,50,0.35)] hover:shadow-[0_8px_30px_rgba(200,162,50,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{tNav("bookConsultation")}</span>
            </Link>
          </div>

          {/* Mobile Controls & Drawer */}
          <MobileNavbar
            locale={locale}
            isRtl={isRtl}
            effectiveScrolled={effectiveScrolled}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            languages={LANGUAGES}
            primaryLinks={primaryLinks}
            labLinks={labLinks}
            heritageLink={heritageLink}
            onSelectLocale={setLocale}
            onLinkClick={handleLinkClick}
          />
        </div>
      </div>
    </header>
  );
}