"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { Award } from "lucide-react";

interface DoctorItem {
  id: string;
  name: string;
  role: string;
  image: string;
}

export function OurDoctors() {
  const t = useTranslations("doctors");
  const { isRtl } = useLanguage();

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Exact 5 doctors in the exact approved order
  const doctors: DoctorItem[] = [
    {
      id: "amr-khaled",
      name: t("list.0.name"),
      role: t("list.0.role"),
      image: "/images/doctors/dr.amr-khaled.webp",
    },
    {
      id: "sally-mosallam",
      name: t("list.1.name"),
      role: t("list.1.role"),
      image: "/images/doctors/dr.sally-mosallam.webp",
    },
    {
      id: "mohamed-hamdy",
      name: t("list.2.name"),
      role: t("list.2.role"),
      image: "/images/doctors/dr.mohamed-hamdy.webp",
    },
    {
      id: "ahmed-magdy",
      name: t("list.3.name"),
      role: t("list.3.role"),
      image: "/images/doctors/dr.ahmed-magdy.webp",
    },
    {
      id: "ahmed-abdel-halim",
      name: t("list.4.name"),
      role: t("list.4.role"),
      image: "/images/doctors/dr.ahmed-abdel-halim.webp",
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
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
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
      id="doctors"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-20 shadow-2xl"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* 1. Signature Multi-Line 3D Ribbon Split Background */}
      <SplitSectionBackground inverted={!isRtl} waveVariant="B" />

      {/* 2. Content */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header — Royal Glass Capsule */}
        <div
          ref={headerRef}
          className="max-w-3xl mx-auto mb-12 sm:mb-16 p-6 sm:p-8 rounded-3xl bg-[#011638]/80 backdrop-blur-md border border-[#DFBF57]/35 shadow-[0_15px_40px_rgba(0,0,0,0.4)] text-center"
        >
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <span className="h-[1px] w-8 sm:w-12 bg-[#DFBF57]/60" />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#DFBF57]/50 bg-[#012052]/90 backdrop-blur-md shadow-md">
              <Award className="w-3.5 h-3.5 text-[#DFBF57]" />
              <span className="text-xs font-bold text-[#DFBF57] uppercase tracking-wider font-mono">
                {t("badge")}
              </span>
            </div>
            <span className="h-[1px] w-8 sm:w-12 bg-[#DFBF57]/60" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display leading-[1.28] mb-3 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {t("title")}
          </h2>

          <p className="text-sm sm:text-base md:text-[17px] text-[#FAF1DD]/95 leading-relaxed font-body">
            {t("subtitle")}
          </p>
        </div>

        {/* Doctor Cards Stack — Single column vertical stack */}
        <div
          ref={gridRef}
          className="flex flex-col max-w-full sm:max-w-xl md:max-w-4xl mx-auto gap-8"
        >
          {doctors.map((doc, idx) => (
            <div
              key={doc.id}
              className="w-full rounded-2xl border-2 border-[#C8A232]/75 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.4)] group flex flex-col md:flex-row items-stretch bg-[#07193D] md:bg-transparent"
            >
              {/* Photo Subsection: Left on English (!isRtl), Right on Arabic (isRtl) */}
              <div
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLightboxIndex(idx);
                }}
                className={`order-1 ${
                  !isRtl ? "md:order-1" : "md:order-2"
                } relative w-full md:w-[340px] lg:w-[380px] shrink-0 cursor-pointer bg-[#F5F2EB]`}
              >
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                {/* Number Badge */}
                <div className={`absolute top-3 ${isRtl ? "left-3" : "right-3"} z-10`}>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#012052]/90 border border-gold-bright text-gold-bright text-xs font-mono font-bold shadow-md backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              {/* Center Gold Divider Line — Visible between the two subsections on desktop */}
              <div
                className={`hidden md:block w-[2px] shrink-0 bg-linear-to-b from-[#DFBF57]/40 via-[#F5DC87] to-[#DFBF57]/40 ${
                  !isRtl ? "md:order-2" : "md:order-2"
                }`}
              />

              {/* Content Subsection: Right on English (!isRtl), Left on Arabic (isRtl) */}
              <div
                className={`order-2 ${
                  !isRtl ? "md:order-3" : "md:order-1"
                } flex-1 px-6 py-5 md:px-10 md:py-10 flex flex-col justify-center items-center md:items-start text-center md:text-start bg-linear-to-b md:bg-linear-to-r from-[#0B2456] via-[#07193D] to-[#020B1D] border-t md:border-t-0 border-gold-bright/25`}
              >
                {/* Desktop-only Badge */}
                <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#012052]/90 border border-gold-bright/45 text-gold-bright text-sm font-mono font-bold mb-4">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>0{idx + 1}</span>
                </div>

                {/* Mobile compact; Desktop classic serif like reference in English */}
                <div className="flex items-center justify-center md:justify-start gap-2 mb-1.5 md:mb-3">
                  <Award className="w-4 h-4 md:hidden text-gold-bright shrink-0" />
                  <h3
                    className={`text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-white leading-snug ${
                      !isRtl
                        ? "font-serif tracking-[0.01em] normal-case"
                        : "font-display"
                    }`}
                  >
                    {doc.name}
                  </h3>
                </div>

                {/* Desktop-only divider */}
                <div className="hidden md:block h-[2px] w-14 bg-gold-bright/70 rounded-full mb-4" />

                {/* Mobile compact; Desktop clean sans with comfortable spacing */}
                <p
                  className={`text-sm md:text-lg lg:text-xl text-gold-bright leading-relaxed max-w-xl ${
                    !isRtl
                      ? "font-sans tracking-[0.015em] font-normal"
                      : "font-body"
                  }`}
                >
                  {doc.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={doctors.map((d) => ({ src: d.image, alt: d.name }))}
        initialIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}