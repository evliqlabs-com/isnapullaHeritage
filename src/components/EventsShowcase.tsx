"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Users, Sparkles, UtensilsCrossed } from "lucide-react";
import { ScrollReveal, EASE_OUT_EXPO } from "./MotionPrimitives";

const EVENT_PILLARS = [
  {
    id: "caterings",
    num: "01",
    title: "Corporate & VIP Caterings",
    shortTitle: "Caterings",
    capacity: "25 – 500+ Guests",
    tagline: "Executive buffets & pot-fresh chafing spreads",
    description:
      "Turn corporate luncheons, launches, and VIP banquets into a culinary talking point with steaming chafing spreads, individual Set Menu boxes, and chilled tropical juice & mojito bars.",
    highlights: [
      "Full Chafing Buffet",
      "Executive Set Boxes",
      "Tropical Juice & Mojito Bar",
    ],
    image: "/images/events/catering.jpg",
    ctaLabel: "Book Corporate Catering",
    href: "/contact",
  },
  {
    id: "birthdays",
    num: "02",
    title: "Birthdays & Milestones",
    shortTitle: "Birthdays",
    capacity: "6 – 80 Guests",
    tagline: "Vibrant sharing platters, mocktails & molten desserts",
    description:
      "Celebrate around loaded Nasi Goreng & Biriyani Sawans, crispy whole Deep Fried Chicken, glowing Royal Blue & Scarlet Red Mojitos, and warm Chocolate Lava Cakes with ice cream.",
    highlights: [
      "Nasi Goreng & Biriyani Sawans",
      "Craft Mojito Pitchers",
      "Chocolate Lava Cake",
    ],
    image: "/images/events/birthdays.jpg",
    ctaLabel: "Reserve Birthday Table",
    href: "/book",
  },
  {
    id: "weddings",
    num: "03",
    title: "Weddings & Nikah Feasts",
    shortTitle: "Weddings",
    capacity: "50 – 600+ Guests",
    tagline: "Grand Heritage Dum Biriyani Sawans & traditional sweets",
    description:
      "Anchor your wedding or Nikah banquet with fragrant saffron Dum Biriyani layered with spiced chicken or beef, Malay pickle, Maldive fish sambal, pineapple, and rich Kithul Watalappam.",
    highlights: [
      "Signature Dum Biriyani",
      "Malay Pickle & Sambal",
      "Large Kithul Watalappam",
    ],
    image: "/images/events/weddings.jpg",
    ctaLabel: "Plan Wedding Feast",
    href: "/contact",
  },
  {
    id: "events",
    num: "04",
    title: "Family Gatherings & Sawans",
    shortTitle: "Family Events",
    capacity: "4 – 40 Guests",
    tagline: "4 & 6 person Sawans served piping hot at the table",
    description:
      "Bring the whole family together around steaming 4 or 6 person Heritage Sawans paired with glossy Devilled Prawns, slow-simmered Chicken Palandi, and flaky golden Ghee Parata.",
    highlights: [
      "4 & 6 Person Sawans",
      "Devilled Seafood & Chicken",
      "Fresh Ghee Parata",
    ],
    image: "/images/events/family-events.jpg",
    ctaLabel: "Reserve Family Sawan",
    href: "/book",
  },
];

export default function EventsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="py-16 sm:py-24 lg:py-[128px] bg-white relative overflow-hidden"
      data-node-id="0:1147"
    >
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
        {/* Top Editorial Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9F9F7] border border-[#DBDFD0] text-[#AD343E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] mb-4">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              Events &amp; Bespoke Catering
            </div>
            <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[54px] leading-[1.08] text-[#2C2F24]">
              Signature hospitality for{" "}
              <span className="italic text-[#AD343E]">every celebration.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-[#414536] text-sm sm:text-base max-w-xs leading-relaxed">
              From intimate 4-person Sawan tables to 500-guest wedding banquets,
              crafted hot from the pot.
            </p>
            <Link
              href="/contact"
              className="btn-figma-outline px-6 py-3.5 text-sm shrink-0 inline-flex items-center justify-center gap-2 w-full sm:w-fit"
            >
              Custom Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Quick Selector Pills (swipeable on mobile, synced with accordion) */}
        <div className="flex sm:flex-wrap gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 sm:mb-8 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {EVENT_PILLARS.map((item, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 snap-start min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-[#2C2F24] text-white shadow-md"
                    : "bg-[#F9F9F7] text-[#414536] border border-[#DBDFD0] hover:border-[#2C2F24]"
                }`}
              >
                <span
                  className={active ? "text-[#dfc085]" : "text-[#AD343E]"}
                >
                  {item.num}
                </span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* DESKTOP: Interactive Expanding Horizontal Accordion Showcase */}
        <div className="hidden lg:flex h-[560px] gap-4">
          {EVENT_PILLARS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  flex: isActive ? "3.3 1 0%" : "1 1 0%",
                  transition: prefersReduced
                    ? "none"
                    : "flex 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative rounded-[24px] overflow-hidden cursor-pointer group border border-[#DBDFD0]/80 shadow-[0_20px_50px_rgba(44,47,36,0.1)] select-none"
              >
                {/* Background Photograph */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={isActive ? "60vw" : "20vw"}
                  className={`object-cover transition-transform duration-1000 ease-out ${
                    isActive ? "scale-100" : "scale-110 group-hover:scale-105"
                  }`}
                />

                {/* Layered Luxury Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-[linear-gradient(to_top,rgba(12,10,9,0.94)_0%,rgba(12,10,9,0.52)_48%,rgba(12,10,9,0.18)_100%)]"
                      : "bg-[linear-gradient(to_top,rgba(12,10,9,0.88)_0%,rgba(12,10,9,0.35)_55%,rgba(12,10,9,0.28)_100%)]"
                  }`}
                />

                {/* Top Row: Number Medallion & Guest Capacity */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-3 z-10">
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold tracking-widest border backdrop-blur-md transition-colors ${
                      isActive
                        ? "bg-[#AD343E] border-[#AD343E] text-white"
                        : "bg-black/45 border-white/20 text-[#f5ede0]"
                    }`}
                  >
                    {item.num}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-xs font-medium text-[#f5ede0] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-[#dfc085]" />
                    {item.capacity}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute inset-x-0 bottom-0 p-7 z-10">
                  {isActive ? (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={item.id}
                        initial={
                          prefersReduced ? false : { opacity: 0, y: 18 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.12,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="max-w-xl space-y-4"
                      >
                        <div className="text-xs font-bold uppercase tracking-[0.24em] text-[#dfc085]">
                          {item.tagline}
                        </div>

                        <h3 className="font-playfair text-3xl xl:text-4xl font-normal text-white leading-tight">
                          {item.title}
                        </h3>

                        <p className="text-sm xl:text-[15px] text-[#e5dccb]/90 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Included Highlights Pills */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.highlights.map((chip) => (
                            <span
                              key={chip}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 text-xs font-medium text-[#f6efe3]"
                            >
                              <UtensilsCrossed className="w-3 h-3 text-[#dfc085]" />
                              {chip}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2">
                          <Link
                            href={item.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#AD343E] hover:bg-[#942932] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors shadow-lg"
                          >
                            {item.ctaLabel}
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dfc085]/90">
                        {item.capacity}
                      </div>
                      <h3 className="font-playfair text-2xl text-white font-normal">
                        {item.shortTitle}
                      </h3>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Rich Interactive Featured Card */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={EVENT_PILLARS[activeIndex].id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="rounded-[20px] overflow-hidden bg-[#14110f] text-white border border-[#DBDFD0] shadow-xl"
            >
              <div className="relative h-[230px] min-[400px]:h-[280px] sm:h-[360px]">
                <Image
                  src={EVENT_PILLARS[activeIndex].image}
                  alt={EVENT_PILLARS[activeIndex].title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110f] via-transparent to-black/30" />
                <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 sm:px-3.5 py-1.5 rounded-full bg-[#AD343E] text-white text-xs font-bold tracking-widest">
                    {EVENT_PILLARS[activeIndex].num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-xs font-medium text-[#f5ede0]">
                    <Users className="w-3.5 h-3.5 text-[#dfc085] shrink-0" />
                    {EVENT_PILLARS[activeIndex].capacity}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-3.5 sm:space-y-4">
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#dfc085]">
                  {EVENT_PILLARS[activeIndex].tagline}
                </div>
                <h3 className="font-playfair text-2xl sm:text-3xl text-white">
                  {EVENT_PILLARS[activeIndex].title}
                </h3>
                <p className="text-sm sm:text-base text-[#e0d6c5]/85 leading-relaxed">
                  {EVENT_PILLARS[activeIndex].description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {EVENT_PILLARS[activeIndex].highlights.map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-[#f6efe3]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="pt-2 sm:pt-3">
                  <Link
                    href={EVENT_PILLARS[activeIndex].href}
                    className="btn-figma-primary w-full sm:w-auto justify-center px-6 py-3.5 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2"
                  >
                    {EVENT_PILLARS[activeIndex].ctaLabel}
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
