"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Tag,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import SmartImage from "@/components/SmartImage";
import { OffersPageSkeleton } from "@/components/LoadingSkeletons";
import {
  EASE_OUT_EXPO,
  staggerContainerVariants,
  fadeUpItemVariants,
} from "@/components/MotionPrimitives";

export default function OffersPage() {
  const { offers, hydrated } = useCatalog();
  const prefersReduced = useReducedMotion();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const activeOffers = offers.filter((o) => o.active);
  const featured = activeOffers[0];
  const remaining = activeOffers.slice(1);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((curr) => (curr === code ? null : curr));
    }, 1400);
  };

  const buildOfferWhatsApp = (title: string, code?: string) => {
    const codePart = code ? ` (Code: ${code})` : "";
    const msg = `Hello Isnapulla Heritage! I'd like to claim the offer: ${title}${codePart}.`;
    return `https://wa.me/94777262090?text=${encodeURIComponent(msg)}`;
  };

  return (
    <main className="bg-[#F9F9F7] py-10 sm:py-20">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
        {/* Editorial Heading */}
        <div className="text-left md:text-center max-w-[680px] md:mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DBDFD0] text-[#AD343E] text-[11px] font-ui font-bold uppercase tracking-[0.2em] mb-3.5">
            <Tag className="w-3.5 h-3.5" />
            Offers &amp; Promos
          </div>
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] text-[#2C2F24] mb-3 sm:mb-4"
          >
            Exclusive Deals &amp; Feast Promos
          </motion.h1>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-[#495460] text-sm sm:text-lg leading-relaxed sm:leading-7"
          >
            Save on 4 &amp; 6 person Heritage Sawans, refreshing Mojito budget
            packs, and group catering packages. Show a promo code or claim
            instantly on WhatsApp.
          </motion.p>
        </div>

        {!hydrated ? (
          <OffersPageSkeleton />
        ) : activeOffers.length === 0 ? (
          <div className="rounded-[20px] bg-white border border-[#DBDFD0] p-12 text-center max-w-xl mx-auto">
            <Sparkles className="w-10 h-10 text-[#AD343E] mx-auto mb-3" />
            <h2 className="font-display font-semibold text-2xl text-[#2C2F24] mb-2">
              New Seasonal Offers Coming Soon
            </h2>
            <p className="text-sm text-[#737865] mb-6">
              All our freshly cooked Sawans, Kottu, and Set Menus are ready to
              order on our menu right now.
            </p>
            <Link
              href="/menu"
              className="btn-figma-primary px-7 py-3.5 text-sm inline-flex items-center gap-2"
            >
              Explore Menu
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {/* FEATURED SPOTLIGHT OFFER */}
            {featured && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="rounded-[24px] overflow-hidden bg-[#17120E] text-[#f6efe3] border border-[#362C23] shadow-xl grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="relative h-[220px] sm:h-[300px] lg:h-auto lg:min-h-[340px] lg:col-span-5">
                  <SmartImage
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17120E]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#17120E]/60" />
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#AD343E] text-white font-ui text-[11px] font-bold uppercase tracking-wider shadow-md">
                    {featured.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-ui font-semibold text-[#dfc085]">
                      <span className="uppercase tracking-[0.18em]">
                        Featured Promotion
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-[#c9beb0] font-normal">
                        <Clock className="w-3.5 h-3.5 text-[#dfc085]" />
                        {featured.validUntil}
                      </span>
                    </div>

                    <h2 className="font-display font-medium text-2xl sm:text-4xl leading-tight text-white">
                      {featured.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#d5cabd] leading-relaxed max-w-2xl">
                      {featured.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildOfferWhatsApp(featured.title, featured.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#e4c287] hover:bg-[#ecd09c] text-[#17120E] px-6 py-3 font-ui text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors active:scale-[0.98]"
                    >
                      Claim on WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    {featured.targetTab && (
                      <Link
                        href={`/menu?tab=${featured.targetTab}`}
                        className="rounded-full border border-white/20 bg-white/8 hover:bg-white/15 text-white px-5 py-3 font-ui text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <UtensilsCrossed className="w-3.5 h-3.5 text-[#dfc085]" />
                        {featured.ctaLabel}
                      </Link>
                    )}

                    {featured.code && (
                      <button
                        type="button"
                        onClick={() => handleCopy(featured.code!)}
                        className="rounded-full border border-dashed border-[#dfc085]/55 bg-[#221B15] px-4 py-2.5 font-ui text-xs font-bold tracking-widest text-[#dfc085] inline-flex items-center gap-2 cursor-pointer hover:border-[#dfc085]"
                      >
                        <span>CODE: {featured.code}</span>
                        {copiedCode === featured.code ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ALL ACTIVE PROMOS GRID */}
            {remaining.length > 0 && (
              <motion.div
                variants={staggerContainerVariants}
                initial={prefersReduced ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              >
                {remaining.map((offer) => {
                  const isDark = offer.accentTheme === "espresso";
                  const isAmber = offer.accentTheme === "amber";
                  return (
                    <motion.div
                      key={offer.id}
                      variants={fadeUpItemVariants}
                      className={`rounded-[20px] overflow-hidden border flex flex-col justify-between transition-shadow hover:shadow-lg ${
                        isDark
                          ? "bg-[#1C1510] text-[#f6efe3] border-[#362C23]"
                          : isAmber
                          ? "bg-[#FBF5EA] text-[#2C2F24] border-[#E4D3B6]"
                          : "bg-white text-[#2C2F24] border-[#DBDFD0]"
                      }`}
                    >
                      <div>
                        <div className="relative h-[190px] sm:h-[210px] overflow-hidden">
                          <SmartImage
                            src={offer.image}
                            alt={offer.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#AD343E] text-white font-ui text-[10px] font-bold uppercase tracking-wider shadow-xs">
                            {offer.badge}
                          </span>
                          <span className="absolute bottom-3 left-3.5 text-[11px] font-medium text-white/95 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#dfc085]" />
                            {offer.validUntil}
                          </span>
                        </div>

                        <div className="p-5 sm:p-6 space-y-2.5">
                          <div
                            className={`font-ui text-[11px] font-bold uppercase tracking-[0.16em] ${
                              isDark ? "text-[#dfc085]" : "text-[#AD343E]"
                            }`}
                          >
                            {offer.discountText}
                          </div>
                          <h3 className="font-display font-semibold text-xl leading-snug">
                            {offer.title}
                          </h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isDark ? "text-[#cfc4b6]" : "text-[#414536]"
                            }`}
                          >
                            {offer.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 space-y-2.5">
                        {offer.code && (
                          <button
                            type="button"
                            onClick={() => handleCopy(offer.code!)}
                            className={`w-full rounded-xl border border-dashed px-3.5 py-2 font-ui text-xs font-bold tracking-widest flex items-center justify-between cursor-pointer transition-colors ${
                              isDark
                                ? "border-[#dfc085]/40 bg-white/5 text-[#dfc085]"
                                : "border-[#CBBBA3] bg-white/70 text-[#2C2F24]"
                            }`}
                          >
                            <span>PROMO CODE: {offer.code}</span>
                            {copiedCode === offer.code ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold tracking-normal">
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </span>
                            ) : (
                              <Copy className="w-3.5 h-3.5 opacity-70" />
                            )}
                          </button>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={buildOfferWhatsApp(offer.title, offer.code)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`rounded-full py-2.5 px-3 font-ui text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors ${
                              isDark
                                ? "bg-[#e4c287] text-[#17120E] hover:bg-[#ecd09c]"
                                : "bg-[#2C2F24] text-white hover:bg-[#19140F]"
                            }`}
                          >
                            Claim Offer
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <Link
                            href={
                              offer.targetTab
                                ? `/menu?tab=${offer.targetTab}`
                                : "/menu"
                            }
                            className={`rounded-full py-2.5 px-3 font-ui text-xs font-semibold border inline-flex items-center justify-center gap-1 transition-colors ${
                              isDark
                                ? "border-white/20 text-[#f6efe3] hover:bg-white/10"
                                : "border-[#C9BBAA] text-[#2C2F24] hover:bg-[#EFE7DB]/60"
                            }`}
                          >
                            View Menu
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
