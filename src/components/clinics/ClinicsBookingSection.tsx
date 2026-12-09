"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { MapPin, CheckCircle2, AlertCircle, Crown, Phone } from "lucide-react";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function BookingForm({
  selectedBranch,
  setSelectedBranch,
  selectedTreatment,
  setSelectedTreatment,
}: {
  selectedBranch: string;
  setSelectedBranch: (val: string) => void;
  selectedTreatment: string;
  setSelectedTreatment: (val: string) => void;
}) {
  const t = useTranslations("clinicsPage");
  const { isRtl } = useLanguage();
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    const branchParam = searchParams.get("branch");
    const treatmentParam = searchParams.get("treatment");

    if (branchParam) {
      if (branchParam === "hurghada") setSelectedBranch("hurghada");
      else if (branchParam === "sheikh-zayed" || branchParam === "zayed") setSelectedBranch("sheikh-zayed");
      else if (branchParam === "giza") setSelectedBranch("giza");
    }

    if (treatmentParam) {
      const match = t.raw("treatmentOptions")?.find((opt: string) =>
        opt.toLowerCase().includes(treatmentParam.toLowerCase())
      );
      if (match) setSelectedTreatment(match);
    }
  }, [searchParams, setSelectedBranch, setSelectedTreatment, t]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !selectedBranch || !selectedTreatment) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setFullName("");
      setPhone("");
      setDateTime("");
      setMessage("");
    }, 800);
  };

  return (
    <div
      id="booking"
      className="scroll-mt-28 p-6 sm:p-10 rounded-3xl bg-white border border-[#C8A232]/40 shadow-xl max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#012968] mb-2">
          {t("formHeading")}
        </h2>
        <p className="text-xs sm:text-sm text-[#2A3B56]/75 font-body">
          {t("formNotice")}
        </p>
      </div>

      {status === "success" && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold mb-1">{isRtl ? "تم استلام طلبك بنجاح" : "Request Received"}</p>
            <p>{t("success")}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-800 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <p>{t("error")}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
            {t("fullName")} <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={isRtl ? "الاسم الكامل" : "Enter your full name"}
            className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
            {t("phone")} <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={isRtl ? "01XXXXXXXXX" : "+20 1XX XXX XXXX"}
            className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body text-left"
            dir="ltr"
          />
        </div>

        {/* Branch & Treatment Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("preferredBranch")} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            >
              <option value="sheikh-zayed">Beverly Hills — Sheikh Zayed</option>
              <option value="giza">Pyramids Road — Giza</option>
              <option value="hurghada">Hurghada</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("treatmentOfInterest")} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={selectedTreatment}
              onChange={(e) => setSelectedTreatment(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            >
              {t.raw("treatmentOptions")?.map((opt: string) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            {selectedTreatment?.toLowerCase().includes("vip") && (
              <div className="mt-2.5 p-3.5 rounded-xl bg-gradient-to-r from-[#020B1D] via-[#051538] to-[#0A255C] border border-[#DFBF57] text-[#DFBF57] text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4 fill-[#DFBF57] shrink-0" />
                  <span className="text-[11px] sm:text-xs">
                    {isRtl
                      ? "باقة كبار الشخصيات VIP: تشمل غرفة خاصة مستقلة، طاقم طبي استشاري، وتسليم التركيبات في خلال 24 ساعة فقط."
                      : "VIP Executive Package: Includes private suite, dedicated consultant team, and 24h prosthetics delivery."}
                  </span>
                </div>
                <a
                  href={`https://wa.me/201033615059?text=${encodeURIComponent(
                    isRtl
                      ? "مرحباً، أود حجز استشارة خدمة كبار الشخصيات VIP في عيادات Magnificent Smile."
                      : "Hello, I would like to book a VIP Executive consultation at Magnificent Smile Clinic."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-[#020B1D] hover:text-white font-bold text-xs hover:bg-[#20ba5a] transition-all shadow-sm"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                  <span>{isRtl ? "واتساب VIP: 01033615059" : "VIP WhatsApp: 01033615059"}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Preferred Date/Time */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
            {t("preferredDateTime")}
          </label>
          <input
            type="text"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            placeholder={isRtl ? "مثال: مساء الأحد أو 5 مساءً" : "e.g., Sunday afternoon or 5:00 PM"}
            className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
            {t("message")}
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={isRtl ? "أي استفسار إضافي أو ملاحظات..." : "Any additional notes or questions..."}
            className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body resize-none"
          />
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] hover:shadow-lg text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer disabled:opacity-50"
          >
            {status === "loading" ? t("submitting") : t("submitButton")}
          </button>
        </div>
      </form>
    </div>
  );
}

interface ClinicsBookingSectionProps {
  selectedBranch: string;
  setSelectedBranch: (val: string) => void;
  selectedTreatment: string;
  setSelectedTreatment: (val: string) => void;
}

export function ClinicsBookingSection({
  selectedBranch,
  setSelectedBranch,
  selectedTreatment,
  setSelectedTreatment,
}: ClinicsBookingSectionProps) {
  const { isRtl } = useLanguage();

  return (
    <section className="relative w-full py-20 sm:py-28 px-0 overflow-hidden z-20 shadow-2xl">
      <SplitSectionBackground inverted={!isRtl} waveVariant="A" />

      <div className="w-full relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Booking Form (Parchment Side) */}
          <div className="w-full flex justify-center items-center p-4 sm:p-6 lg:p-0 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <div className="w-full max-w-xl mx-auto">
              <Suspense fallback={<div className="text-center py-10 font-bold text-[#0F266A]">Loading booking form...</div>}>
                <BookingForm
                  selectedBranch={selectedBranch}
                  setSelectedBranch={setSelectedBranch}
                  selectedTreatment={selectedTreatment}
                  setSelectedTreatment={setSelectedTreatment}
                />
              </Suspense>
            </div>
          </div>

          {/* Concierge & Clinic Info (Royal Blue Side) */}
          <div className="w-full flex justify-center items-center p-4 sm:p-6 lg:p-0 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <div className="w-full max-w-lg mx-auto p-6 sm:p-8 rounded-3xl bg-[#03112E]/90 border-2 border-[#C8A232]/60 shadow-[0_16px_45px_rgba(1,32,82,0.65)] backdrop-blur-md text-white">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C8A232]/30">
                <div className="w-10 h-10 rounded-xl bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-display text-white">
                    {isRtl ? "خدمة المرضى والحجوزات" : "Patient Care Concierge"}
                  </h3>
                  <span className="text-[11px] font-mono text-[#DFBF57]">
                    {isRtl ? "خطوط مباشرة لكافة الفروع" : "Direct Branch Hotlines"}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {[
                  {
                    branch: isRtl ? "فرع الغردقة (البحر الأحمر)" : "Hurghada Branch",
                    phone: "01122208262",
                    raw: "+201122208262",
                    isVip: false,
                  },
                  {
                    branch: isRtl ? "فرع بيفرلي هيلز (الشيخ زايد)" : "Sheikh Zayed (Beverly Hills)",
                    phone: "01114159449",
                    raw: "+201114159449",
                    isVip: false,
                  },
                  {
                    branch: isRtl ? "فرع شارع الهرم (الجيزة)" : "Giza (Pyramids Road)",
                    phone: "01124336636",
                    raw: "+201124336636",
                    isVip: false,
                  },
                  {
                    branch: isRtl ? "خدمة كبار الشخصيات VIP" : "VIP Executive Service",
                    phone: "01033615059",
                    raw: "+201033615059",
                    isVip: true,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl flex items-center justify-between ${
                      item.isVip
                        ? "bg-gradient-to-r from-[#DFBF57]/20 via-[#DFBF57]/10 to-transparent border border-[#DFBF57] shadow-md"
                        : "bg-white/5 border border-[#C8A232]/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        {item.isVip && <Crown className="w-3.5 h-3.5 fill-[#DFBF57] text-[#DFBF57]" />}
                        <p className={`text-xs font-bold mb-0.5 ${item.isVip ? "text-[#DFBF57]" : "text-white"}`}>
                          {item.branch}
                        </p>
                      </div>
                      <a
                        href={`tel:${item.raw}`}
                        className="text-xs font-mono text-[#DFBF57] hover:underline"
                        dir="ltr"
                      >
                        {item.phone}
                      </a>
                    </div>
                    <a
                      href={`https://wa.me/${item.phone.replace(/[^0-9]/g, "")}${
                        item.isVip
                          ? `?text=${encodeURIComponent(
                              isRtl
                                ? "مرحباً، أود الاستفسار وحجز خدمة كبار الشخصيات VIP في عيادات Magnificent Smile."
                                : "Hello, I would like to book a VIP Executive consultation at Magnificent Smile Clinic."
                            )}`
                          : ""
                      }`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        item.isVip
                          ? "bg-[#25D366] text-[#020B1D] hover:bg-[#20ba5a] shadow-sm font-mono font-bold"
                          : "bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/30"
                      }`}
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                      <span>{item.isVip ? (isRtl ? "واتساب VIP" : "VIP WhatsApp") : "WhatsApp"}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#DFBF57]/10 border border-[#DFBF57]/30 text-[11px] text-[#E2E8F0] leading-relaxed">
                {isRtl
                  ? "يتم تأكيد جميع المواعيد فورياً عبر الهاتف أو الواتساب من فريق خدمة المرضى."
                  : "All appointment requests are promptly verified via telephone or WhatsApp by our clinic team."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
