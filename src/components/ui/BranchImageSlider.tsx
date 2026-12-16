"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export interface BranchImageSliderProps {
  images: string | string[];
  alt: string;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  showDots?: boolean;
  showArrows?: boolean;
  isRtl?: boolean;
}

export function BranchImageSlider({
  images,
  alt,
  sizes = "(max-width: 1024px) 100vw, 33vw",
  className = "",
  imageClassName = "object-contain",
  showDots = true,
  showArrows = true,
  isRtl = false,
}: BranchImageSliderProps) {
  const tCommon = useTranslations("common");
  const normalizedImages = Array.isArray(images) ? images : images ? [images] : [];
  const validImages = normalizedImages.filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = validImages.length;

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      const wrapped = ((index % count) + count) % count;
      setActiveIndex(wrapped);
    },
    [count]
  );

  const handlePrev = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(activeIndex - 1);
    },
    [activeIndex, goTo]
  );

  const handleNext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(activeIndex + 1);
    },
    [activeIndex, goTo]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || count <= 1) return;
    const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX;
    const deltaX = touchStartX - touchEndX;
    const swipeThreshold = 40;

    if (Math.abs(deltaX) > swipeThreshold) {
      const movedForward = isRtl ? deltaX < 0 : deltaX > 0;
      goTo(movedForward ? activeIndex + 1 : activeIndex - 1);
    }
    setTouchStartX(null);
  };

  if (count === 0) {
    return <div className={`relative w-full h-full bg-[#0A1128] ${className}`} />;
  }

  if (count === 1) {
    return (
      <>
        <div
          onClick={() => setLightboxOpen(true)}
          className={`relative w-full h-full overflow-hidden cursor-zoom-in ${className}`}
        >
          <Image
            src={validImages[0]}
            alt={alt}
            fill
            sizes={sizes}
            className={imageClassName}
          />
        </div>
        <ImageLightbox
          images={validImages.map((src) => ({ src, alt }))}
          initialIndex={0}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <div
        dir="ltr"
        className={`relative w-full h-full overflow-hidden select-none ${className}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label={alt}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {validImages.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              onClick={() => setLightboxOpen(true)}
              className="relative min-w-full h-full shrink-0 cursor-zoom-in"
            >
              <Image
                src={src}
                alt={`${alt} (${idx + 1} / ${count})`}
                fill
                sizes={sizes}
                className={imageClassName}
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

      {showArrows && (
        <>
          <button
            type="button"
            onClick={isRtl ? handleNext : handlePrev}
            aria-label={isRtl ? tCommon("nextImage") : tCommon("previousImage")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={isRtl ? handlePrev : handleNext}
            aria-label={isRtl ? tCommon("previousImage") : tCommon("nextImage")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {showDots && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs">
          {validImages.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  goTo(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={isActive ? "true" : "false"}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isActive ? "w-4 bg-[#DFBF57]" : "w-1.5 bg-white/65 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      )}
      </div>

      <ImageLightbox
        images={validImages.map((src, idx) => ({
          src,
          alt: `${alt} (${idx + 1} / ${count})`,
        }))}
        initialIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}