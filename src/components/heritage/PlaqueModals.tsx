import React from "react";
import { Check, Share2, X, Globe } from "lucide-react";
import { PlaqueInscriptionCard } from "./PlaqueInscriptionCard";

interface PlaqueZoomModalProps {
  eyebrow: string;
  inscriptionLabel: string;
  hieroglyphsText: string;
  idPrefix: string;
  onClose: () => void;
}

export function PlaqueZoomModal({
  eyebrow,
  inscriptionLabel,
  hieroglyphsText,
  idPrefix,
  onClose,
}: PlaqueZoomModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-[#030e24]/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#071d3c] border border-[#C8A232]/60 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#C8A232]/30 text-white">
          <span className="text-xs font-sans font-bold tracking-[2px] uppercase text-[#ffe0a0]">
            {eyebrow}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-sans font-semibold cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-8 overflow-auto max-h-[85vh]">
          <PlaqueInscriptionCard
            inscriptionLabel={inscriptionLabel}
            hieroglyphsText={hieroglyphsText}
            idPrefix={idPrefix}
            enlarged
          />
        </div>
      </div>
    </div>
  );
}

interface PlaqueQrModalProps {
  locale: string;
  plaqueNumber: string;
  modalTitle: string;
  modalDesc: string;
  copiedLabel: string;
  copyLabel: string;
  copied: boolean;
  origin: string;
  qrImageUrl: string;
  onCopy: () => void;
  onClose: () => void;
}

export function PlaqueQrModal({
  locale,
  plaqueNumber,
  modalTitle,
  modalDesc,
  copiedLabel,
  copyLabel,
  copied,
  origin,
  qrImageUrl,
  onCopy,
  onClose,
}: PlaqueQrModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-[#010C1F]/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl bg-[#FDFBF7] border-2 border-[#C8A232] p-6 sm:p-8 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#012052]/10 text-[#012052] hover:bg-[#012052] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF1DD] border border-[#C8A232]/50 text-[#955904] text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
          <Globe className="w-3.5 h-3.5" />
          <span>{locale.toUpperCase()}</span>
        </div>

        <h3 className="text-lg font-bold font-serif text-[#0a234a] mb-1">
          {modalTitle}
        </h3>
        <p className="text-xs text-[#2A3B56]/80 font-body mb-5">{modalDesc}</p>

        <div className="mx-auto w-56 h-56 p-3 rounded-2xl bg-white border-2 border-[#C8A232]/40 shadow-inner flex items-center justify-center mb-5">
          {origin && (
            <img
              src={qrImageUrl}
              alt={`QR Code for ${plaqueNumber}`}
              className="w-full h-full object-contain"
            />
          )}
        </div>

        <button
          type="button"
          onClick={onCopy}
          className="w-full py-3 px-4 rounded-xl bg-[#0a234a] text-[#ffe0a0] font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Share2 className="w-4 h-4" />
          )}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
    </div>
  );
}
