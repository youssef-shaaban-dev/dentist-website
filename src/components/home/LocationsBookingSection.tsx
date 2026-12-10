"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { BranchImageSlider } from "@/components/ui/BranchImageSlider";
import { MapPin, Phone, CalendarCheck, ArrowRight, ArrowLeft } from "lucide-react";

export function LocationsBookingSection() {
  const t = useTranslations("locationsBooking");
  const { isRtl, locale } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaBarRef = useRef<HTMLDivElement>(null);

  const branches = [
    {
      id: "hurghada",
      num: "01",
      name: t("branches.hurghada.name"),
      address: t("branches.hurghada.address"),
      phone: t("branches.hurghada.phone"),
      phoneRaw: "+201122208262",
      href: `/${locale}/clinics#hurghada`,
      images: [
        "/images/home/our-locations/hurghada/hurghada-1-16x9.webp",
        "/images/home/our-locations/hurghada/hurghada-2-clean.webp",
        "/images/home/our-locations/hurghada/hurghada-3-16x9.webp",
        "/images/home/our-locations/hurghada/hurghada-4-16x9.webp",
        "/images/home/our-locations/hurghada/hurghada-5-16x9.webp",
        "/images/home/our-locations/hurghada/hurghada-6-clean.webp",
      ],
      badge: isRtl ? "فرع الغردقة • البحر الأحمر" : "HURGHADA BRANCH",
    },
    {
      id: "sheikh-zayed",
      num: "02",
      name: t("branches.zayed.name"),
      address: t("branches.zayed.address"),
      phone: t("branches.zayed.phone"),
      phoneRaw: "+201114159449",
      href: `/${locale}/clinics#sheikh-zayed`,
      images: [
        "/images/home/our-locations/beverly/beverly-1-16x9.webp",
        "/images/home/our-locations/beverly/beverly-2-clean.webp",
        "/images/home/our-locations/beverly/beverly-3-clean.webp",
        "/images/home/our-locations/beverly/beverly-4-clean.webp",
        "/images/home/our-locations/beverly/beverly-5-clean.webp",
        "/images/home/our-locations/beverly/beverly-6-clean.webp",
      ],
      badge: isRtl ? "فرع الشيخ زايد • بيفرلي هيلز" : "SHEIKH ZAYED BRANCH",
    },
    {
      id: "giza",
      num: "03",
      name: t("branches.giza.name"),
      address: t("branches.giza.address"),
      phone: t("branches.giza.phone"),
      phoneRaw: "+201124336636",
      href: `/${locale}/clinics#giza`,
      images: [
        "/images/home/our-locations/pyramids/pyramids-1-16x9.webp",
        "/images/home/our-locations/pyramids/pyramids-2-clean.webp",
        "/images/home/our-locations/pyramids/pyramids-3-clean.webp",
        "/images/home/our-locations/pyramids/pyramids-4-clean.webp",
        "/images/home/our-locations/pyramids/pyramids-5-clean.webp",
        "/images/home/our-locations/pyramids/pyramids-6-clean.webp",
      ],
      badge: isRtl ? "فرع الجيزة • شارع الهرم" : "GIZA BRANCH",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (ctaBarRef.current) {
        gsap.fromTo(
          ctaBarRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ctaBarRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isRtl]);

  return (
    <section
      ref={sectionRef}
      id="locations"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <SplitSectionBackground inverted={!isRtl} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={headerRef}
          className="max-w-3xl mx-auto mb-12 sm:mb-16 p-6 sm:p-8 rounded-3xl bg-[#011638]/80 backdrop-blur-md border border-gold-bright/35 shadow-[0_15px_40px_rgba(0,0,0,0.4)] text-center"
        >
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="h-[1px] w-8 sm:w-12 bg-gold-bright/60" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold-bright/50 bg-[#012052]/90 backdrop-blur-md shadow-md">
              <MapPin className="w-3.5 h-3.5 text-gold-bright" />
              <span className="text-xs font-bold text-gold-bright uppercase tracking-wider font-mono">
                {t("badge")}
              </span>
            </div>
            <span className="h-[1px] w-8 sm:w-12 bg-gold-bright/60" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display leading-[1.28] mb-3 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {t("headline")}
          </h2>

          <p className="text-sm sm:text-base md:text-[17px] text-[#FAF1DD]/95 leading-relaxed font-body">
            {t("websiteCopy")}
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 max-w-3xl mx-auto gap-8"
        >
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#0B2456] via-[#07193D] to-[#020B1D] border-2 border-[#C8A232]/70 shadow-[0_14px_35px_rgba(0,0,0,0.45)] flex flex-col"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#9A5F13] via-gold-bright to-[#9A5F13]" />

              {/* Branch Photo / Slider */}
              <div className="relative h-72 sm:h-96 md:h-[460px] w-full select-none overflow-hidden">
                <BranchImageSlider
                  images={branch.images}
                  alt={branch.name}
                  sizes="(max-width: 768px) 100vw, 768px"
                  imageClassName="object-contain"
                />

                <div className={`pointer-events-none absolute top-3 ${isRtl ? "left-3" : "right-3"} z-20`}>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#012052]/95 text-white text-[10px] sm:text-xs font-bold shadow-md backdrop-blur-md">
                    <MapPin className="w-3.5 h-3.5 text-gold-bright" />
                    <span>{branch.badge}</span>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-3">
                  {branch.name}
                </h3>

                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-gold-bright mt-0.5 shrink-0" />
                  <span className="text-sm text-[#B8C5D9] font-body leading-snug">
                    {branch.address}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-5">
                  <Phone className="w-4 h-4 text-gold-bright shrink-0" />
                  <a
                    href={`tel:${branch.phoneRaw}`}
                    className="text-sm font-mono font-bold text-white hover:text-gold-bright transition-colors"
                    dir="ltr"
                  >
                    {branch.phone}
                  </a>
                </div>

                <div className="flex-1" />

                <Link
                  href={branch.href}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-[#9A5F13] via-[#C8A232] to-[#9A5F13] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg hover:brightness-110 transition-all font-body cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-white" />
                  <span>{t("bookCta")}</span>
                  <ArrowIcon className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div
          ref={ctaBarRef}
          className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href={`/${locale}/clinics#booking`}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#9A5F13] via-[#C8A232] to-[#9A5F13] text-white font-bold text-sm sm:text-base uppercase tracking-wider shadow-lg hover:shadow-xl hover:brightness-110 transition-all font-body cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5 text-white" />
            <span>{isRtl ? "احجز في أي فرع الآن" : "Book at Any Branch"}</span>
            <ArrowIcon className="w-5 h-5 text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}