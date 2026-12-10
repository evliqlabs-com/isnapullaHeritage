"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  ArrowUpRight,
  Phone,
  Check,
  Maximize2,
  X,
  Banknote,
} from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import { VacancyAd } from "@/data/vacanciesData";
import SmartImage from "@/components/SmartImage";

const DEFAULT_HR_PHONE = "+94 77 726 2090";

function toWhatsAppHref(vacancy: VacancyAd): string {
  const digits = (vacancy.applyPhone || DEFAULT_HR_PHONE).replace(/[^\d]/g, "");
  const cleanNumber = digits.startsWith("0")
    ? `94${digits.slice(1)}`
    : digits || "94777262090";
  const text = `Hello Isnapulla Heritage, I would like to apply for the "${vacancy.title}" (${vacancy.employmentType} · ${vacancy.department}) vacancy.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

function toTelHref(phone?: string): string {
  const raw = (phone || DEFAULT_HR_PHONE).replace(/[^\d+]/g, "");
  return `tel:${raw || "+94777262090"}`;
}

export default function VacanciesSection() {
  const { vacancies, hydrated } = useCatalog();
  const [posterPreview, setPosterPreview] = useState<VacancyAd | null>(null);

  const activeVacancies = useMemo(
    () => vacancies.filter((v) => v.active),
    [vacancies]
  );

  // Show nothing on the homepage unless admin has active vacancies published
  if (!hydrated || activeVacancies.length === 0) {
    return null;
  }

  const count = activeVacancies.length;
  const isSingle = count === 1;
  const containerWidth = isSingle
    ? "max-w-[780px]"
    : count === 2
    ? "max-w-[920px]"
    : "max-w-[1160px]";

  return (
    <section
      id="careers"
      aria-label="Current Job Vacancies"
      className="py-8 sm:py-12 lg:py-14 bg-[#F3EDE3]/80 border-y border-[#E5DAC8]"
    >
      <div className={`${containerWidth} mx-auto px-4 sm:px-6 space-y-5 sm:space-y-7`}>
        {/* Compact Editorial Header */}
        <div
          className={`flex flex-col ${
            isSingle ? "sm:flex-row sm:items-end justify-between" : "md:flex-row md:items-end justify-between"
          } gap-3`}
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#DFD3C0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#AD343E] animate-pulse" />
              <span className="text-[10px] font-ui font-bold uppercase tracking-[0.16em] text-[#8A5A2B]">
                Now Hiring · Careers
              </span>
            </div>

            <h2 className="font-display font-medium text-[22px] sm:text-[28px] lg:text-[32px] text-[#1A1612] leading-[1.15] tracking-[-0.02em]">
              Join the{" "}
              <span className="italic text-[#8A5A2B] font-normal">
                Isnapulla Heritage
              </span>{" "}
              Team
            </h2>

            <p className="text-xs sm:text-[13px] text-[#574D42] leading-relaxed">
              Open culinary &amp; hospitality positions in Dharga Town.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-[#19140F] text-[#dfc085] text-[11px] font-ui font-bold tracking-wide shrink-0">
            <Briefcase className="w-3 h-3 text-[#AD343E]" />
            {count} {count === 1 ? "Open Role" : "Open Roles"}
          </div>
        </div>

        {/* Vacancy Cards */}
        <div
          className={
            isSingle
              ? "grid grid-cols-1"
              : count === 2
              ? "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          }
        >
          {activeVacancies.map((vacancy) => {
            const hasImage = Boolean(vacancy.image?.trim());

            return (
              <article
                key={vacancy.id}
                className={`group rounded-[16px] bg-white border border-[#E5DAC8] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 ${
                  isSingle && hasImage
                    ? "flex flex-col sm:flex-row sm:items-stretch"
                    : "flex flex-col"
                }`}
              >
                {/* Compact Uncropped Poster Frame OR Crisp Slim Top Bar */}
                {hasImage ? (
                  <button
                    type="button"
                    onClick={() => setPosterPreview(vacancy)}
                    aria-label={`View full ${vacancy.title} advertisement`}
                    className={`relative bg-[#FAF7F2] border-[#EFE7DB] overflow-hidden cursor-zoom-in shrink-0 text-left ${
                      isSingle
                        ? "w-full h-44 sm:h-auto sm:w-[215px] md:w-[240px] border-b sm:border-b-0 sm:border-r"
                        : "w-full h-40 border-b"
                    }`}
                  >
                    <SmartImage
                      src={vacancy.image!}
                      alt={`${vacancy.title} vacancy advertisement`}
                      fill
                      sizes={
                        isSingle
                          ? "(max-width: 640px) 100vw, 240px"
                          : "(max-width: 640px) 100vw, 33vw"
                      }
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      title="Expand poster"
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#19140F]/70 hover:bg-[#19140F] text-white backdrop-blur-xs inline-flex items-center justify-center shadow-xs transition-colors"
                    >
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </button>
                ) : (
                  <div className="bg-[#19140F] px-4 py-2.5 flex items-center justify-between gap-2 border-b border-white/10">
                    <span className="text-[10px] font-ui font-bold uppercase tracking-[0.16em] text-[#dfc085] truncate">
                      {vacancy.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#AD343E] text-white text-[10px] font-ui font-bold uppercase tracking-wider shrink-0">
                      {vacancy.employmentType}
                    </span>
                  </div>
                )}

                {/* Compact Role Details */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3.5 min-w-0">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-ui font-bold uppercase tracking-[0.14em] text-[#8A5A2B] truncate">
                        {vacancy.department}
                      </span>
                      {hasImage && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#AD343E]/10 text-[#AD343E] text-[10px] font-ui font-bold uppercase tracking-wider shrink-0">
                          {vacancy.employmentType}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-medium text-lg sm:text-[21px] text-[#1A1612] leading-snug">
                      {vacancy.title}
                    </h3>

                    {/* Compact Meta Chips */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-[11px] font-ui font-medium text-[#574D42]">
                        <MapPin className="w-3 h-3 text-[#AD343E]" />
                        {vacancy.location}
                      </span>
                      {vacancy.salaryRange && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-[11px] font-ui font-semibold text-[#1A1612]">
                          <Banknote className="w-3 h-3 text-[#8A5A2B]" />
                          {vacancy.salaryRange}
                        </span>
                      )}
                      {vacancy.shiftSchedule && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-[11px] font-ui font-medium text-[#574D42]">
                          <Clock className="w-3 h-3 text-[#8A5A2B]" />
                          {vacancy.shiftSchedule}
                        </span>
                      )}
                      {vacancy.closingDate && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200/70 text-[11px] font-ui font-semibold text-[#AD343E]">
                          <Calendar className="w-3 h-3" />
                          {vacancy.closingDate}
                        </span>
                      )}
                    </div>

                    {vacancy.description && (
                      <p className="text-xs sm:text-[13px] text-[#4A4138] leading-relaxed line-clamp-3">
                        {vacancy.description}
                      </p>
                    )}

                    {vacancy.requirements.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {vacancy.requirements.slice(0, 5).map((req, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F6F4EF] text-[11px] text-[#2C2F24]"
                          >
                            <Check className="w-3 h-3 text-[#AD343E] shrink-0" />
                            <span>{req}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Compact Mobile Grid + Desktop Inline Buttons */}
                  <div className="pt-3 border-t border-[#EFE7DB] grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                    <a
                      href={toWhatsAppHref(vacancy)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#19140F] hover:bg-[#AD343E] text-white text-[11px] sm:text-xs font-ui font-bold transition-colors whitespace-nowrap"
                    >
                      <span>Apply WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <a
                      href={toTelHref(vacancy.applyPhone)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full border border-[#DFD3C0] hover:border-[#19140F] bg-[#FAF7F2] hover:bg-white text-[#1A1612] text-[11px] sm:text-xs font-ui font-bold transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3 h-3 text-[#AD343E] shrink-0" />
                      <span className="truncate">
                        {vacancy.applyPhone || DEFAULT_HR_PHONE}
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Poster Lightbox for Advertisement Posters */}
      <AnimatePresence>
        {posterPreview && posterPreview.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPosterPreview(null)}
            className="fixed inset-0 z-50 bg-[#19140F]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#19140F] border border-[#dfc085]/30 rounded-[18px] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10">
                <div className="min-w-0 pr-3">
                  <div className="text-[10px] font-ui font-bold uppercase tracking-wider text-[#dfc085] truncate">
                    {posterPreview.department} · {posterPreview.employmentType}
                  </div>
                  <h4 className="font-display text-base sm:text-lg text-white truncate">
                    {posterPreview.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPosterPreview(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Close poster preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative w-full h-[60vh] sm:h-[68vh] bg-[#120e0a]">
                <SmartImage
                  src={posterPreview.image}
                  alt={posterPreview.title}
                  fill
                  sizes="90vw"
                  className="object-contain p-3"
                />
              </div>
              <div className="px-4 sm:px-5 py-3 bg-[#120e0a] flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10">
                <span className="text-xs text-white/75">
                  {posterPreview.location}
                  {posterPreview.salaryRange
                    ? ` · ${posterPreview.salaryRange}`
                    : ""}
                </span>
                <a
                  href={toWhatsAppHref(posterPreview)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#AD343E] hover:bg-[#912831] text-white text-xs font-ui font-bold"
                >
                  Apply on WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
