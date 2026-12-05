"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Play,
  UtensilsCrossed,
  Sparkles,
  Flame,
  Quote,
  X,
} from "lucide-react";
import {
  ScrollReveal,
  staggerContainerVariants,
  fadeUpItemVariants,
} from "@/components/MotionPrimitives";

const FACTS = [
  { value: "60+", label: "Menu Creations" },
  { value: "4–6", label: "Person Sawans" },
  { value: "19", label: "Menu Categories" },
  { value: "100%", label: "Satisfied Guests" },
];

const REVIEWS = [
  {
    title: "“The best restaurant”",
    body: "Last night we ordered the 6-person Dum Biriyani Heritage Sawan and Devil Prawns — we were blown away. Inviting modern vibe and unforgettable pot flavour.",
    name: "Amir Hassan",
    role: "Regular Guest",
    avatar: "/figma/avatar-1.png",
  },
  {
    title: "“Simply delicious”",
    body: "Isnapulla Heritage exceeded expectations on all fronts. From sizzling Seafood Kottu to Chicken Shower Pasta and Kithul Watalappam, every dish is spot on.",
    name: "Shalini Perera",
    role: "Food Enthusiast",
    avatar: "/figma/avatar-2.png",
  },
  {
    title: "“One of a kind catering”",
    body: "We booked their team for a family celebration and the Sawans arrived piping hot, generous, and bursting with aroma. Highly recommended!",
    name: "Mohamed Rafiq",
    role: "Event Host",
    avatar: "/figma/avatar-3.png",
  },
];

export default function AboutPage() {
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  return (
    <main>
      {/* 1. HERO STORY (App Story Card on Mobile, Overlap on Desktop) */}
      <section className="py-8 sm:py-20 lg:py-28 bg-[#F9F9F7]" data-node-id="0:926">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          {/* MOBILE UI */}
          <ScrollReveal className="md:hidden space-y-5">
            <div className="rounded-[22px] overflow-hidden bg-white border border-[#DBDFD0] shadow-sm">
              <div className="relative h-[220px]">
                <Image
                  src="/figma/about-wrap.png"
                  alt="Isnapulla Heritage signature cuisine"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#AD343E] text-white text-[11px] font-bold uppercase tracking-wider">
                    Our Story
                  </span>
                  <span className="text-[11px] text-white/90 font-medium">
                    75B Main St, Dharga Town
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h1 className="font-playfair font-medium text-[28px] leading-tight text-[#2C2F24]">
                  Bold pot-cooked food for your family &amp; crew.
                </h1>
                <p className="text-sm leading-relaxed text-[#414536]">
                  Authentic pot-simmered recipes, high-heat wok mastery, and a
                  vibrant contemporary atmosphere — from 6-person Dum Biriyani
                  Sawans to sizzling Kottu and craft Mojitos.
                </p>
                <div className="pt-2 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/menu"
                    className="btn-figma-primary py-3 text-xs text-center flex items-center justify-center"
                  >
                    Explore Menu
                  </Link>
                  <a
                    href="tel:+94777262090"
                    className="btn-figma-outline py-3 text-xs text-center flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#AD343E]" />
                    Call Desk
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* DESKTOP & TABLET UI */}
          <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="left" className="lg:col-span-6 relative pb-10 sm:pb-16">
              <div className="relative h-[300px] min-[400px]:h-[380px] sm:h-[566px] w-full sm:w-[90%] rounded-[12px] overflow-hidden">
                <Image
                  src="/figma/about-wrap.png"
                  alt="Isnapulla Heritage signature cuisine"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="sm:absolute sm:right-0 sm:bottom-0 mt-[-56px] sm:mt-0 mx-3 sm:mx-0 bg-[#474747] text-white rounded-[12px] p-6 min-[400px]:p-8 sm:p-11 max-w-[411px] shadow-xl relative z-10">
                <h3 className="font-bold text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.72px] mb-5 sm:mb-7">
                  Come and visit us
                </h3>
                <div className="space-y-4 sm:space-y-5 text-[#F9F9F7] text-sm sm:text-base leading-6">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <Phone className="w-5 h-5 shrink-0 mt-0.5 text-[#DBDFD0]" />
                    <span className="min-w-0 break-words">+94 77 726 2090 / +94 34 227 0167</span>
                  </div>
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <Mail className="w-5 h-5 shrink-0 mt-0.5 text-[#DBDFD0]" />
                    <a
                      href="https://www.facebook.com/profile.php?id=100063953413099"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 break-all sm:break-words hover:underline"
                    >
                      facebook.com/IsnapullaHeritage
                    </a>
                  </div>
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#DBDFD0]" />
                    <span className="min-w-0 break-words">75B Main Street, Dharga Town 12090, Sri Lanka</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-6 space-y-5 sm:space-y-6">
              <h1 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[55px] leading-tight sm:leading-[60.5px] text-[#2C2F24]">
                We provide bold pot-cooked food for your family &amp; crew.
              </h1>
              <p className="font-medium text-base sm:text-lg leading-7 text-[#2C2F24]">
                Our story began with a clear vision: bring together authentic
                pot-simmered recipes, high-heat wok mastery, and a vibrant
                contemporary atmosphere where everyone feels welcome.
              </p>
              <p className="text-base leading-6 text-[#414536]">
                At Isnapulla Heritage, dining is an experience built around
                generosity and flavour — from signature 6-person Dum Biriyani
                Sawans to late-night Kottu, Shower Pasta, fresh tropical juices,
                and Kithul Watalappam.
              </p>
              <div className="pt-2">
                <Link
                  href="/menu"
                  className="inline-flex justify-center w-full sm:w-auto btn-figma-primary px-8 py-4 text-base"
                >
                  Explore Our Menu
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 1B. FOUNDER'S MESSAGE (Compact Portrait Header Card on Mobile, Editorial 2-Col on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[112px] bg-white border-t border-[#DBDFD0]/60">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          {/* MOBILE UI */}
          <ScrollReveal className="md:hidden rounded-[22px] bg-[#F9F9F7] border border-[#DBDFD0] p-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-[16px] overflow-hidden border border-[#DBDFD0] bg-white shrink-0">
                <Image
                  src="/images/founder-iras-ismail.jpg"
                  alt="Iras Ismail — Founder & Owner of Isnapulla Heritage"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[#AD343E] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                  <Quote className="w-3 h-3 shrink-0" />
                  Founder&apos;s Message
                </div>
                <div className="font-playfair font-semibold text-xl text-[#2C2F24]">
                  Iras Ismail
                </div>
                <div className="text-[11px] font-medium text-[#737865]">
                  Founder &amp; Owner • Isnapulla Heritage
                </div>
              </div>
            </div>

            <h2 className="font-playfair font-medium text-2xl leading-snug text-[#2C2F24]">
              Every pot we cook is a promise of warmth, flavour &amp; pride.
            </h2>

            <blockquote className="space-y-3 text-[#414536] text-sm leading-relaxed border-l-2 border-[#AD343E] pl-3.5">
              <p>
                &ldquo;When I started Isnapulla Heritage, my goal was simple:
                create a lively, modern place where friends, families, and
                celebrations could come together over food that tastes
                unmistakably honest and unforgettable.&rdquo;
              </p>
              <p>
                &ldquo;Whether it&apos;s a 6-person Dum Biriyani Sawan or
                late-night Kottu, thank you for making us part of your
                table.&rdquo;
              </p>
            </blockquote>
          </ScrollReveal>

          {/* DESKTOP & TABLET UI */}
          <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Founder Portrait */}
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="relative max-w-[400px] sm:max-w-[440px] mx-auto">
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden border border-[#DBDFD0] figma-card-shadow bg-[#F4F3EF]">
                  <Image
                    src="/images/founder-iras-ismail.jpg"
                    alt="Iras Ismail — Founder & Owner of Isnapulla Heritage"
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-4 sm:mt-5 text-center">
                  <div className="font-playfair font-semibold text-xl sm:text-2xl text-[#2C2F24]">
                    Iras Ismail
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#AD343E] mt-1">
                    Founder &amp; Owner • Isnapulla Heritage
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Founder Message Copy */}
            <ScrollReveal direction="right" className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-[#AD343E] text-xs font-bold uppercase tracking-[0.22em]">
                <Quote className="w-4 h-4 shrink-0" />
                Founder&apos;s Message
              </div>

              <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[52px] leading-tight sm:leading-[58px] text-[#2C2F24]">
                Every pot we cook is a promise of warmth, flavour &amp; pride.
              </h2>

              <blockquote className="space-y-4 sm:space-y-5 text-[#414536] text-base sm:text-lg leading-7 sm:leading-8 border-l-2 border-[#AD343E] pl-4 sm:pl-6">
                <p>
                  &ldquo;When I started Isnapulla Heritage, my goal was simple:
                  create a lively, modern place where friends, families, and
                  celebrations could come together over food that tastes
                  unmistakably honest and unforgettable.&rdquo;
                </p>
                <p>
                  &ldquo;Whether it&apos;s a 6-person Dum Biriyani Sawan anchoring
                  a family gathering, a sizzling plate of Kottu late in the
                  evening, or full-scale catering for your biggest milestones, we
                  pour care into every spice, every wok toss, and every guest who
                  walks through our doors. Thank you for making us part of your
                  table.&rdquo;
                </p>
              </blockquote>

              <div className="pt-4 flex items-center gap-4">
                <div className="h-px w-12 bg-[#AD343E]" />
                <div>
                  <div className="font-playfair italic font-semibold text-2xl text-[#2C2F24]">
                    Iras Ismail
                  </div>
                  <div className="text-sm text-[#737865]">
                    Isnapulla Heritage Restaurant &amp; Catering — Taste of the Pot
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. AUTHENTIC TASTE BANNER + 3 FEATURES (Figma Node 0:873) */}
      <section className="bg-white pb-16 sm:pb-20" data-node-id="0:873">
        <div className="relative h-[360px] sm:h-[620px] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/hero-feast.jpg"
            alt="Taste of the Pot"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#2C2F24]/65" />

          <ScrollReveal className="relative z-10 text-center max-w-[620px] px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setStoryModalOpen(true)}
              aria-label="Open Taste of the Pot spotlight"
              className="w-20 h-20 sm:w-[106px] sm:h-[106px] rounded-full bg-white text-[#AD343E] flex items-center justify-center mx-auto mb-6 sm:mb-8 shadow-2xl hover:scale-105 transition-transform cursor-pointer"
            >
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
            </button>
            <h2 className="font-playfair font-medium text-2xl min-[380px]:text-3xl sm:text-[55px] leading-tight sm:leading-[60.5px] text-white">
              Feel the authentic &amp; original taste from us
            </h2>
          </ScrollReveal>
        </div>

        {/* 3 Features Row */}
        <div className="max-w-[1272px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {[
            {
              icon: UtensilsCrossed,
              title: "Multi Cuisine",
              desc: "Sri Lankan Kottu & Biriyani Sawans alongside Chinese fried rice, pasta, and mojitos.",
            },
            {
              icon: Sparkles,
              title: "Easy To Pre-Order",
              desc: "Add dishes directly to your Order Tray and attach them to your table or catering request.",
            },
            {
              icon: Flame,
              title: "Cooked Pot-Fresh",
              desc: "Every curry, devilled plate, and fried rice is prepared hot to order.",
            },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 rounded-full bg-[#AD343E]/10 text-[#AD343E] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[20px] leading-[26px] text-[#2C2F24] mb-2">
                    {f.title}
                  </h3>
                  <p className="text-[#414536] text-base leading-6">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. GUEST FACTS 2x2 + IMAGE (Figma Node 0:841) */}
      <section className="py-16 sm:py-24 lg:py-[120px] bg-[#F9F9F7]" data-node-id="0:841">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-7 space-y-8 sm:space-y-10">
              <div className="max-w-[556px] space-y-4">
                <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[55px] leading-tight sm:leading-[60.5px] text-[#2C2F24]">
                  A little information for our valuable guests
                </h2>
                <p className="text-[#414536] text-base leading-6">
                  Whether it&apos;s a quick weekday Set Menu or a full wedding
                  catering spread, our kitchen is built around generous portions
                  and unmistakable flavour.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-6 max-w-[610px]">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="h-[136px] sm:h-[174px] rounded-[8px] bg-white border border-[#DBDFD0] flex flex-col items-center justify-center text-center px-3 sm:px-6"
                  >
                    <div className="font-playfair font-medium text-3xl min-[380px]:text-4xl sm:text-[55px] leading-none text-[#2C2F24] mb-2 sm:mb-3">
                      {fact.value}
                    </div>
                    <div className="font-medium text-sm sm:text-lg text-[#414536]">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-5">
              <div className="relative h-[320px] sm:h-[680px] rounded-[12px] overflow-hidden">
                <Image
                  src="/images/menu-sawan.jpg"
                  alt="Dum Biriyani Heritage Sawan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS (Swipeable Cards on Mobile, 3-Col Grid on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[120px] bg-white" data-node-id="0:798">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <ScrollReveal className="flex items-end justify-between md:block md:text-center mb-6 sm:mb-16">
            <h2 className="font-playfair font-medium text-[28px] min-[400px]:text-3xl sm:text-[55px] leading-tight sm:leading-[60.5px] text-[#2C2F24]">
              What Our Customers Say
            </h2>
            <span className="md:hidden text-[11px] font-medium text-[#737865] shrink-0 pb-1">
              Swipe →
            </span>
          </ScrollReveal>

          {/* MOBILE UI */}
          <div className="md:hidden mobile-snap-rail flex gap-3.5 overflow-x-auto -mx-4 px-4 pb-2">
            {REVIEWS.map((r) => (
              <div
                key={`mob-${r.name}`}
                className="w-[82vw] max-w-[320px] shrink-0 snap-center rounded-[18px] bg-[#F9F9F7] border border-[#DBDFD0]/70 p-5 flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="font-bold text-lg text-[#AD343E] mb-3">
                    {r.title}
                  </h3>
                  <p className="text-[#414536] text-sm leading-relaxed">
                    {r.body}
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-[#DBDFD0]">
                  <Image
                    src={r.avatar}
                    alt={r.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover w-12 h-12 shrink-0"
                  />
                  <div>
                    <div className="font-bold text-sm text-[#2C2F24]">
                      {r.name}
                    </div>
                    <div className="text-xs text-[#737865]">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP & TABLET UI */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {REVIEWS.map((r) => (
              <motion.div
                key={r.name}
                variants={fadeUpItemVariants}
                className="rounded-[12px] bg-[#F9F9F7] p-6 sm:p-9 flex flex-col justify-between md:last:col-span-2 lg:last:col-span-1"
              >
                <div>
                  <h3 className="font-bold text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.72px] text-[#AD343E] mb-5 sm:mb-6">
                    {r.title}
                  </h3>
                  <p className="text-[#414536] text-base sm:text-[18px] leading-7 sm:leading-[28px] pb-6 sm:pb-8 border-b border-[#DBDFD0]">
                    {r.body}
                  </p>
                </div>

                <div className="flex items-center gap-4 sm:gap-5 pt-6 sm:pt-8">
                  <Image
                    src={r.avatar}
                    alt={r.name}
                    width={70}
                    height={70}
                    className="rounded-full object-cover w-14 h-14 sm:w-[70px] sm:h-[70px] shrink-0"
                  />
                  <div>
                    <div className="font-bold text-base text-[#2C2F24]">
                      {r.name}
                    </div>
                    <div className="text-base text-[#414536]">{r.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Spotlight Modal */}
      <AnimatePresence>
        {storyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStoryModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs z-[85] flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 36, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 36, scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full max-h-[90dvh] overflow-y-auto bg-white rounded-t-[24px] sm:rounded-[16px] shadow-2xl pb-[env(safe-area-inset-bottom)]"
            >
              <div className="relative h-52 sm:h-72">
                <Image
                  src="/images/hero-feast.jpg"
                  alt="Isnapulla Heritage Feast"
                  fill
                  sizes="700px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#2C2F24] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 sm:p-8 space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD343E]">
                  Taste of the Pot
                </div>
                <h3 className="font-playfair text-2xl sm:text-3xl text-[#2C2F24]">
                  Crafted Fresh for Every Table &amp; Celebration
                </h3>
                <p className="text-[#414536] text-base leading-6">
                  Every Sawan, curry pot, and sizzling Kottu plate at Isnapulla
                  Heritage is prepared fresh to order using aromatic Sri Lankan
                  spices and quality ingredients.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/book"
                    onClick={() => setStoryModalOpen(false)}
                    className="btn-figma-primary px-6 py-3 text-sm text-center flex-1 sm:flex-initial"
                  >
                    Book A Table
                  </Link>
                  <Link
                    href="/menu"
                    onClick={() => setStoryModalOpen(false)}
                    className="btn-figma-outline px-6 py-3 text-sm text-center flex-1 sm:flex-initial"
                  >
                    Browse Menu
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
