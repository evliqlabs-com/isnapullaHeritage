"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Users, UtensilsCrossed } from "lucide-react";
import {
  ScrollReveal,
  EASE_OUT_EXPO,
  staggerContainerVariants,
  fadeUpItemVariants,
} from "./MotionPrimitives";

const EVENT_PILLARS = [
  {
    id: "caterings",
    num: "01",
    title: "Corporate & VIP Caterings",
    shortTitle: "Caterings",
    capacity: "25–500+ Guests",
    mobileSub: "Buffets, set boxes & craft drinks",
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
    capacity: "6–80 Guests",
    mobileSub: "Sharing platters, mojitos & desserts",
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
    capacity: "50–600+ Guests",
    mobileSub: "Dum Biriyani & traditional sweets",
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
    capacity: "4–40 Guests",
    mobileSub: "4 & 6 person Heritage Sawans",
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
      className="py-14 lg:py-[128px] bg-[#17120E] lg:bg-white relative overflow-hidden"
      data-node-id="0:1147"
    >
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
        {/* MOBILE UI ONLY: Dark Luxury Stacked Event Rows */}
        <div className="lg:hidden space-y-6">
          <ScrollReveal className="space-y-3">
            <div className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#dfc085]">
              03 &nbsp;/&nbsp; GATHER TOGETHER
            </div>
            <h2 className="font-display font-normal text-[34px] min-[380px]:text-[38px] leading-[1.08] text-[#f6efe3]">
              Made for
              <br />
              celebrations.
            </h2>
            <p className="text-sm leading-relaxed text-[#b8afa2]">
              From intimate Sawan tables to full-service wedding banquets.
            </p>
          </ScrollReveal>

          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="space-y-3"
          >
            {EVENT_PILLARS.map((item) => (
              <motion.div key={`mob-${item.id}`} variants={fadeUpItemVariants}>
                <Link
                  href={item.href}
                  className="rounded-[16px] bg-[#221B15] border border-[#362C23] hover:border-[#dfc085]/50 p-3 flex items-center gap-3.5 active:scale-[0.99] transition-all"
                >
                  <div className="relative w-[76px] h-[68px] rounded-[10px] overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#dfc085]">
                      {item.capacity}
                    </div>
                    <h3 className="font-ui font-semibold text-[15px] leading-snug text-[#f6efe3] truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#a59c90] truncate">
                      {item.mobileSub}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#dfc085] shrink-0 mr-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <Link
            href="/contact"
            className="w-full rounded-full bg-[#e4c287] hover:bg-[#ecd09c] text-[#17120E] py-4 px-6 font-ui font-semibold text-sm inline-flex items-center justify-center gap-2 active:scale-[0.99] transition-all shadow-lg"
          >
            <span>Get a custom quote</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* DESKTOP UI: Preserved Header, Selector Pills & Expanding Horizontal Accordion */}
        <div className="hidden lg:block">
          {/* Top Editorial Header */}
          <ScrollReveal className="flex flex-row items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-display font-medium text-[50px] leading-[1.12] text-[#2C2F24]">
                Signature hospitality for{" "}
                <span className="italic text-[#AD343E]">every celebration.</span>
              </h2>
            </div>

            <div className="flex flex-row items-center gap-4">
              <p className="text-[#414536] text-base max-w-xs leading-relaxed">
                From intimate 4-person Sawan tables to 500-guest wedding banquets,
                crafted hot from the pot.
              </p>
              <Link
                href="/contact"
                className="btn-figma-outline px-6 py-3.5 text-sm shrink-0 inline-flex items-center justify-center gap-2 w-fit"
              >
                Custom Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Quick Selector Pills */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {EVENT_PILLARS.map((item, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative min-h-[42px] px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors cursor-pointer flex items-center gap-2 ${
                    active
                      ? "text-white"
                      : "bg-[#F9F9F7] text-[#414536] border border-[#DBDFD0] hover:border-[#2C2F24]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eventsActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#2C2F24] shadow-md -z-10"
                    />
                  )}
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

          {/* Interactive Expanding Horizontal Accordion Showcase */}
          <div className="flex h-[560px] gap-4">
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

                        <h3 className="font-display text-3xl xl:text-[34px] font-semibold text-white leading-tight">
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
                      <h3 className="font-display text-xl text-white font-semibold">
                        {item.shortTitle}
                      </h3>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
