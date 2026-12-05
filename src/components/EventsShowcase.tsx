"use client";

import { useRef, useState } from "react";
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
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const selectMobilePillar = (idx: number) => {
    setActiveIndex(idx);
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[idx] as HTMLElement | undefined;
    if (card) {
      rail.scrollTo({
        left: card.offsetLeft - 16,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  const handleMobileScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const center = rail.scrollLeft + rail.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < rail.children.length; i++) {
      const el = rail.children[i] as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(center - elCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    if (closest !== activeIndex) setActiveIndex(closest);
  };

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

        {/* Quick Selector Pills (synced with accordion on desktop & snap carousel on mobile) */}
        <div className="flex sm:flex-wrap gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 sm:mb-8 no-scrollbar">
          {EVENT_PILLARS.map((item, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectMobilePillar(idx)}
                className={`relative shrink-0 min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-colors cursor-pointer flex items-center gap-2 ${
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

        {/* MOBILE & TABLET: Swipeable App-Style Story Carousel */}
        <div className="lg:hidden">
          <div
            ref={railRef}
            onScroll={handleMobileScroll}
            className="mobile-snap-rail flex gap-3.5 overflow-x-auto -mx-4 px-4 pb-2"
          >
            {EVENT_PILLARS.map((item) => (
              <div
                key={item.id}
                className="w-[84vw] max-w-[360px] sm:w-[400px] shrink-0 snap-center rounded-[22px] overflow-hidden bg-[#14110f] text-white border border-[#DBDFD0] shadow-lg flex flex-col"
              >
                <div className="relative h-[210px] sm:h-[260px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110f] via-transparent to-black/30" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#AD343E] text-white text-[11px] font-bold tracking-widest">
                      {item.num}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[11px] font-medium text-[#f5ede0]">
                      <Users className="w-3 h-3 text-[#dfc085] shrink-0" />
                      {item.capacity}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dfc085]">
                      {item.tagline}
                    </div>
                    <h3 className="font-playfair text-2xl text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#e0d6c5]/85 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] text-[#f6efe3]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={item.href}
                    className="btn-figma-primary w-full justify-center px-5 py-3 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 active:scale-[0.98]"
                  >
                    {item.ctaLabel}
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-4">
            {EVENT_PILLARS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.shortTitle}`}
                onClick={() => selectMobilePillar(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? "w-6 bg-[#AD343E]"
                    : "w-1.5 bg-[#DBDFD0]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
