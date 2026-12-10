"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt?: string;
}

interface ImageLightboxProps {
  images: (string | LightboxImage)[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageLightbox({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const normalizedImages: LightboxImage[] = images
    .filter(Boolean)
    .map((item) => (typeof item === "string" ? { src: item, alt: "" } : item));

  const count = normalizedImages.length;

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(Math.max(0, Math.min(initialIndex, count - 1)));
    }
  }, [isOpen, initialIndex, count]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && count > 1) {
        setActiveIndex((prev) => (prev - 1 + count) % count);
      } else if (e.key === "ArrowRight" && count > 1) {
        setActiveIndex((prev) => (prev + 1) % count);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, count, onClose]);

  if (!isOpen || count === 0 || typeof document === "undefined") {
    return null;
  }

  const current = normalizedImages[activeIndex] || normalizedImages[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return createPortal(
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || "Image Preview"}
      onClick={onClose}
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null || count <= 1) return;
        const deltaX = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(deltaX) > 40) {
          setActiveIndex((prev) =>
            deltaX > 0 ? (prev + 1) % count : (prev - 1 + count) % count
          );
        }
        setTouchStartX(null);
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-10 animate-fadeIn select-none"
    >
      {/* Top-Right Close Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image preview"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Left Navigation Arrow */}
      {count > 1 && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {/* Right Navigation Arrow */}
      {count > 1 && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Main Zoomed Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center justify-center max-w-5xl w-full max-h-[85vh]"
      >
        <div className="relative w-full h-[70vh] sm:h-[80vh] flex items-center justify-center">
          <Image
            src={current.src}
            alt={current.alt || "Preview"}
            fill
            sizes="95vw"
            className="object-contain rounded-2xl drop-shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
            priority
          />
        </div>

        {/* Bottom Pagination Dots */}
        {count > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md">
            {normalizedImages.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Go to image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    isActive ? "w-6 bg-[#DFBF57]" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
