import React from "react";
import {
  LotusCornerOrnaments,
  TiltedLotusCrest,
} from "@/components/ui/LotusOrnaments";

interface PlaqueInscriptionCardProps {
  inscriptionLabel: string;
  hieroglyphsText: string;
  idPrefix: string;
  enlarged?: boolean;
}

export function PlaqueInscriptionCard({
  inscriptionLabel,
  hieroglyphsText,
  idPrefix,
  enlarged = false,
}: PlaqueInscriptionCardProps) {
  const glyphLines = hieroglyphsText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="relative w-full p-[2px] bg-gradient-to-br from-[#F6E29F] via-[#C8A232] to-[#7A5410] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      <div
        className={`relative w-full bg-[radial-gradient(circle_at_50%_32%,#19478E_0%,#0B2860_55%,#05153A_100%)] text-center overflow-hidden ${
          enlarged ? "px-6 py-10 sm:px-12 sm:py-14" : "px-5 py-7 sm:px-8 sm:py-9"
        }`}
      >
        <div className="absolute inset-2 border border-[#DFBF57]/70 pointer-events-none" />

        <LotusCornerOrnaments
          idPrefix={idPrefix}
          insetClassName="{v}-2 {h}-2"
          sizeClassName="w-11 h-11 sm:w-14 sm:h-14"
          opacityClassName="opacity-100"
        />

        <div className="relative z-10 flex justify-center mb-3">
          <TiltedLotusCrest className="w-11 h-8 sm:w-12 sm:h-9 text-[#DFBF57] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
        </div>

        <div className="relative z-10 text-[10px] sm:text-[11px] font-sans font-semibold tracking-[3.4px] uppercase text-[#FAF1DD]/95 mb-5 sm:mb-6">
          {inscriptionLabel}
        </div>

        <div
          dir="ltr"
          className={`relative z-10 space-y-2 sm:space-y-2.5 select-all leading-[1.35] ${
            enlarged
              ? "text-[18px] sm:text-[26px] md:text-[32px]"
              : "text-[13.5px] sm:text-[19px] lg:text-[17px] xl:text-[20px]"
          }`}
          style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.65))" }}
        >
          {glyphLines.map((line, i) => (
            <div
              key={i}
              className="whitespace-nowrap tracking-[0.02em] bg-gradient-to-b from-[#FFF3BA] via-[#E2BD52] to-[#A6791E] bg-clip-text text-transparent font-semibold"
              style={{ WebkitTextStroke: "0.35px rgba(246, 226, 159, 0.55)" }}
            >
              {line}
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-6 sm:mt-7 mx-auto w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#E5C25C] to-transparent" />
      </div>
    </div>
  );
}
