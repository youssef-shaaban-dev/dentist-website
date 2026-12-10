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
      image:
        "/images/doctors/dr.amr-khaled.png",
    },
    {
      id: "sally-mosallam",
      name: t("list.1.name"),
      role: t("list.1.role"),
      image:
        "/images/doctors/dr.sally-mosallam.png",
    },
    {
      id: "mohamed-hamdy",
      name: t("list.2.name"),
      role: t("list.2.role"),
      image:
        "/images/doctors/dr.mohamed-hamdy.png",
    },
    {
      id: "ahmed-magdy",
      name: t("list.3.name"),
      role: t("list.3.role"),
      image:
        "/images/doctors/dr.ahmed-magdy.png",
    },
    {
      id: "ahmed-abdel-halim",
      name: t("list.4.name"),
      role: t("list.4.role"),
      image:
        "/images/doctors/dr.ahmed-abdel-halim.png",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animate header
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

      // Animate cards grid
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
          {/* Category Kicker Badge */}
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

          {/* Two-Tone Luxury Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-display leading-[1.28] mb-3 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {t("title")}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-[17px] text-[#FAF1DD]/95 leading-relaxed font-body">
            {t("subtitle")}
          </p>
        </div>

        {/* Doctor Cards Stack — single column vertical stack */}
        <div
          ref={gridRef}
         className="grid grid-cols-1 max-w-2xl mx-auto gap-8"
        >
          {doctors.map((doc, idx) => (
            <div
              key={doc.id}
            className="rounded-2xl bg-gradient-to-b from-[#0B2456] via-[#07193D] to-[#020B1D] border-2 border-[#C8A232]/70 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.4)] group"
            >
              {/* Gold Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#9A5F13] via-[#DFBF57] to-[#9A5F13]" />

              {/* Portrait Photo (16:9 Full-Bleed, Zero Letterboxing) */}
             <div className="relative aspect-3/4 w-full overflow-hidden bg-[#020B1D]">
              <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 20vw"
                  className="object-contain  object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Number Badge */}
                <div className={`absolute top-3 ${isRtl ? "left-3" : "right-3"} z-10`}>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#012052]/90 border border-[#DFBF57] text-[#DFBF57] text-xs font-mono font-bold shadow-md backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              {/* Info Area */}
              <div className="px-6 py-5 text-center border-t border-[#DFBF57]/25">
                <div className="flex items-center justify-center gap-2 mb-1.5">
                  <Award className="w-4 h-4 text-[#DFBF57]" />
                  <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                    {doc.name}
                  </h3>
                </div>
                <p className="text-sm text-[#DFBF57] font-body">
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
