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
import { ScrollReveal } from "@/components/MotionPrimitives";

const DEFAULT_HR_PHONE = "+94 77 726 2090";

function toWhatsAppHref(vacancy: VacancyAd): string {
  const digits = (vacancy.applyPhone || DEFAULT_HR_PHONE).replace(/[^\d]/g, "");
  const cleanNumber = digits.startsWith("0") ? `94${digits.slice(1)}` : digits || "94777262090";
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

  const isSingle = activeVacancies.length === 1;

  return (
    <section
      id="careers"
      aria-label="Current Job Vacancies"
      className="py-12 sm:py-20 lg:py-24 bg-[#F3EDE3] border-y border-[#E5DAC8]"
    >
      <div className="container-figma space-y-8 sm:space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DFD3C0] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#AD343E] animate-pulse" />
                <span className="text-[11px] font-ui font-bold uppercase tracking-[0.18em] text-[#8A5A2B]">
                  Now Hiring · Join Our Team
                </span>
              </div>

              <h2 className="font-display font-medium text-[28px] sm:text-4xl lg:text-[48px] text-[#1A1612] leading-[1.12] tracking-[-0.02em]">
                Career Opportunities at{" "}
                <span className="italic text-[#8A5A2B] font-normal">
                  Isnapulla Heritage
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#574D42] leading-relaxed">
                Grow with Dharga Town&apos;s finest family restaurant. Explore our
                open kitchen, service, and hospitality positions below.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full bg-[#19140F] text-[#dfc085] text-xs font-ui font-bold tracking-wide">
              <Briefcase className="w-3.5 h-3.5 text-[#AD343E]" />
              {activeVacancies.length}{" "}
              {activeVacancies.length === 1 ? "Open Position" : "Open Positions"}
            </div>
          </div>
        </ScrollReveal>

        {/* Vacancy Cards */}
        <div
          className={
            isSingle
              ? "grid grid-cols-1 gap-6"
              : activeVacancies.length === 2
              ? "grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          }
        >
          {activeVacancies.map((vacancy, idx) => {
            const hasImage = Boolean(vacancy.image?.trim());

            return (
              <ScrollReveal key={vacancy.id} delay={idx * 0.06}>
                <article
                  className={`group rounded-[20px] bg-white border border-[#E5DAC8] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 h-full flex ${
                    isSingle && hasImage
                      ? "flex-col lg:grid lg:grid-cols-12"
                      : "flex-col"
                  }`}
                >
                  {/* Visual Banner / Poster OR Heritage Typography Header */}
                  {hasImage ? (
                    <div
                      className={`relative bg-[#19140F] overflow-hidden ${
                        isSingle
                          ? "aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:col-span-5"
                          : "aspect-[16/10] w-full"
                      }`}
                    >
                      <SmartImage
                        src={vacancy.image!}
                        alt={`${vacancy.title} vacancy advertisement`}
                        fill
                        sizes={
                          isSingle
                            ? "(max-width: 1024px) 100vw, 42vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#19140F]/80 via-[#19140F]/15 to-transparent" />

                      {/* Badges on poster */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#AD343E] text-white text-[10px] font-ui font-bold uppercase tracking-wider shadow-xs">
                          {vacancy.employmentType}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPosterPreview(vacancy)}
                          className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs inline-flex items-center justify-center transition-colors cursor-pointer"
                          aria-label={`View full ${vacancy.title} advertisement poster`}
                          title="View full advertisement"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-ui font-bold uppercase tracking-[0.16em] text-[#dfc085]">
                          {vacancy.department}
                        </span>
                        <span className="text-[11px] font-ui font-medium text-white/85 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#dfc085]" />
                          {vacancy.location}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#19140F] px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10">
                      <span className="text-[11px] font-ui font-bold uppercase tracking-[0.16em] text-[#dfc085]">
                        {vacancy.department}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#AD343E] text-white text-[10px] font-ui font-bold uppercase tracking-wider">
                        {vacancy.employmentType}
                      </span>
                    </div>
                  )}

                  {/* Body Content */}
                  <div
                    className={`p-5 sm:p-6 lg:p-7 flex flex-col justify-between flex-1 gap-5 ${
                      isSingle && hasImage ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div>
                        <h3 className="font-display font-medium text-2xl sm:text-[26px] text-[#1A1612] leading-snug">
                          {vacancy.title}
                        </h3>

                        {/* Quick Details Pills */}
                        <div className="flex flex-wrap items-center gap-2 mt-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-xs font-ui font-medium text-[#574D42]">
                            <MapPin className="w-3.5 h-3.5 text-[#AD343E]" />
                            {vacancy.location}
                          </span>
                          {vacancy.salaryRange && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-xs font-ui font-semibold text-[#1A1612]">
                              <Banknote className="w-3.5 h-3.5 text-[#8A5A2B]" />
                              {vacancy.salaryRange}
                            </span>
                          )}
                          {vacancy.shiftSchedule && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#EFE7DB] text-xs font-ui font-medium text-[#574D42]">
                              <Clock className="w-3.5 h-3.5 text-[#8A5A2B]" />
                              {vacancy.shiftSchedule}
                            </span>
                          )}
                          {vacancy.closingDate && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-200/70 text-xs font-ui font-semibold text-[#AD343E]">
                              <Calendar className="w-3.5 h-3.5" />
                              Closing: {vacancy.closingDate}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#4A4138] leading-relaxed">
                        {vacancy.description}
                      </p>

                      {vacancy.requirements.length > 0 && (
                        <div className="pt-1 space-y-2">
                          <div className="text-[11px] font-ui font-bold uppercase tracking-[0.14em] text-[#8A5A2B]">
                            Key Requirements
                          </div>
                          <ul
                            className={`grid gap-1.5 ${
                              isSingle ? "sm:grid-cols-2" : "grid-cols-1"
                            }`}
                          >
                            {vacancy.requirements.slice(0, 6).map((req, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#2C2F24]"
                              >
                                <Check className="w-3.5 h-3.5 text-[#AD343E] shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-[#EFE7DB] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      <a
                        href={toWhatsAppHref(vacancy)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#19140F] hover:bg-[#AD343E] text-white text-xs sm:text-sm font-ui font-bold transition-colors"
                      >
                        Apply on WhatsApp
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <a
                        href={toTelHref(vacancy.applyPhone)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#DFD3C0] hover:border-[#19140F] bg-[#FAF7F2] hover:bg-white text-[#1A1612] text-xs font-ui font-bold transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#AD343E]" />
                        {vacancy.applyPhone || DEFAULT_HR_PHONE}
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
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
              className="relative max-w-3xl w-full bg-[#19140F] border border-[#dfc085]/30 rounded-[20px] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10">
                <div>
                  <div className="text-[11px] font-ui font-bold uppercase tracking-wider text-[#dfc085]">
                    {posterPreview.department} · {posterPreview.employmentType}
                  </div>
                  <h4 className="font-display text-lg text-white">
                    {posterPreview.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPosterPreview(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
                  aria-label="Close poster preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative w-full h-[65vh] sm:h-[72vh] bg-black/50">
                <SmartImage
                  src={posterPreview.image}
                  alt={posterPreview.title}
                  fill
                  sizes="90vw"
                  className="object-contain p-2"
                />
              </div>
              <div className="px-4 sm:px-6 py-3.5 bg-[#120e0a] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-white/70">
                  {posterPreview.location}
                  {posterPreview.salaryRange
                    ? ` · ${posterPreview.salaryRange}`
                    : ""}
                </span>
                <a
                  href={toWhatsAppHref(posterPreview)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#AD343E] hover:bg-[#912831] text-white text-xs font-ui font-bold"
                >
                  Apply Now on WhatsApp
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
