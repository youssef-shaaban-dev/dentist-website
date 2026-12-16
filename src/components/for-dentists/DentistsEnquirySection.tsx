"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useLanguage } from "@/i18n/IntlProviderWrapper";
import { SplitSectionBackground } from "@/components/ui/SplitSectionBackground";
import { Stethoscope, CheckCircle2, AlertCircle, Send, Cpu } from "lucide-react";

function DentistEnquiryForm() {
  const t = useTranslations("forDentistsPage");
  const tPrivacy = useTranslations("privacyPolicy");
  const { locale } = useLanguage();
  const searchParams = useSearchParams();

  const serviceOptions = (t.raw("serviceOptions") as string[] | undefined) ?? [];
  const serviceParam = searchParams.get("service");
  const isAligner = Boolean(serviceParam && serviceParam.toLowerCase().includes("aligner"));
  const defaultService = isAligner
    ? serviceOptions[1] ?? "Clear Aligners"
    : serviceOptions[0] ?? "E.max Veneers";

  const [dentistName, setDentistName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [requiredService, setRequiredService] = useState(defaultService);
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dentistName.trim() || !clinicName.trim() || !cityCountry.trim() || !phone.trim() || !requiredService || !acceptedPrivacy) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setDentistName("");
      setClinicName("");
      setCityCountry("");
      setPhone("");
      setEmail("");
      setDetails("");
      setAcceptedPrivacy(false);
    }, 800);
  };

  return (
    <div
      id="enquiry"
      className="p-6 sm:p-10 rounded-3xl bg-white border border-[#C8A232]/40 shadow-xl max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] text-[10px] font-mono font-bold text-[#955904] mb-2 border border-[#C8A232]/30">
          <Stethoscope className="w-3.5 h-3.5" />
          <span>{t("enquiry.badge")}</span>
        </div>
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
            <p className="font-bold mb-1">{t("enquiry.sentTitle")}</p>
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
        {/* Row 1: Dentist Name & Clinic Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("dentistName")} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={dentistName}
              onChange={(e) => setDentistName(e.target.value)}
              placeholder={t("enquiry.namePlaceholder")}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("clinicName")} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              placeholder={t("enquiry.clinicPlaceholder")}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            />
          </div>
        </div>

        {/* Row 2: City / Country & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("cityCountry")} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={cityCountry}
              onChange={(e) => setCityCountry(e.target.value)}
              placeholder={t("enquiry.cityPlaceholder")}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("phone")} <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+20 1XX XXX XXXX"
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body text-left"
              dir="ltr"
            />
          </div>
        </div>

        {/* Row 3: Required Service & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("requiredService")} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={requiredService}
              onChange={(e) => setRequiredService(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body"
            >
              {t.raw("serviceOptions")?.map((opt: string) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
              {t("email")}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="doctor@clinic.com"
              className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body text-left"
              dir="ltr"
            />
          </div>
        </div>

        {/* Enquiry Details */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#012968] mb-1.5">
            {t("enquiryDetails")}
          </label>
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={t("enquiry.detailsPlaceholder")}
            className="w-full px-4 py-3 rounded-xl border border-[#C8A232]/40 focus:border-[#012968] focus:ring-2 focus:ring-[#C8A232]/30 outline-none text-xs sm:text-sm bg-[#FAF8F5]/50 transition-all font-body resize-none"
          />
        </div>

        {/* Privacy Consent Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#C8A232]/35 cursor-pointer hover:border-[#C8A232] transition-colors">
            <input
              type="checkbox"
              required
              checked={acceptedPrivacy}
              onChange={(e) => setAcceptedPrivacy(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-[#C8A232] text-[#012968] focus:ring-[#C8A232] accent-[#012968] shrink-0 cursor-pointer"
            />
            <span className="text-xs text-[#2A3B56] font-body leading-relaxed">
              {tPrivacy("consentText")}{" "}
              <Link
                href={`/${locale}/privacy-policy`}
                className="font-bold text-[#955904] hover:text-[#012968] underline underline-offset-2"
              >
                {tPrivacy("readPolicyLink")}
              </Link>
              <span className="text-rose-500"> *</span>
            </span>
          </label>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#955904] via-[#C8A232] to-[#955904] hover:shadow-lg text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4 text-white" />
            <span>{status === "loading" ? t("submitting") : t("submitButton")}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function DentistsEnquirySection() {
  const t = useTranslations("forDentistsPage");
  const { isRtl } = useLanguage();
  const partnershipPoints = (t.raw("enquiry.partnershipPoints") as string[] | undefined) ?? [];

  return (
    <section id="enquiry" className="relative w-full py-20 sm:py-28 px-0 overflow-hidden z-20 shadow-2xl">
      <SplitSectionBackground inverted={!isRtl} waveVariant="A" />

      <div className="w-full relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Enquiry Form (Parchment Side) */}
          <div className="w-full flex justify-center items-center p-4 sm:p-6 lg:p-0 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <div className="w-full max-w-xl mx-auto">
              <Suspense fallback={<div className="text-center py-10 font-bold text-[#0F266A]">Loading enquiry form...</div>}>
                <DentistEnquiryForm />
              </Suspense>
            </div>
          </div>

          {/* Partnership Reassurance (Royal Blue Side) */}
          <div className="w-full flex justify-center items-center p-4 sm:p-6 lg:p-0 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <div className="w-full max-w-lg mx-auto p-6 sm:p-8 rounded-3xl bg-[#03112E]/90 border-2 border-[#C8A232]/60 shadow-[0_16px_45px_rgba(1,32,82,0.65)] backdrop-blur-md text-white">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C8A232]/30">
                <div className="w-10 h-10 rounded-xl bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-display text-white">
                    {t("enquiry.partnershipTitle")}
                  </h3>
                  <span className="text-[11px] font-mono text-[#DFBF57]">
                    {t("enquiry.partnershipSubtitle")}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {partnershipPoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#E2E8F0]">
                    <div className="w-4 h-4 rounded-full bg-[#DFBF57]/20 border border-[#DFBF57] text-[#DFBF57] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#DFBF57]/10 border border-[#DFBF57]/30 text-[11px] text-[#E2E8F0] leading-relaxed">
                {t("enquiry.reviewNotice")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
