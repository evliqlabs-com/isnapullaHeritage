"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Tag,
  ShoppingCart,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import CinematicHero from "@/components/cinematic-hero/CinematicHero";
import EventsShowcase from "@/components/EventsShowcase";
import {
  ScrollReveal,
  staggerContainerVariants,
  fadeUpItemVariants,
} from "@/components/MotionPrimitives";

const BROWSE_CATEGORIES = [
  {
    title: "Rice & Kottu",
    desc: "Sizzling Chicken, Beef & Seafood Kottu, Nasi Goreng, Dragon Rice and flaky Ghee Parata.",
    icon: "/figma/cat-icon-1.svg",
    href: "/menu?tab=rice-kottu",
  },
  {
    title: "Sawans & Curries",
    desc: "4 & 6 person Dum Biriyani Heritage Sawans, creamy Kurma, Masala and fiery Devilled dishes.",
    icon: "/figma/cat-icon-2.svg",
    href: "/menu?tab=sawan",
  },
  {
    title: "Juices & Mojitos",
    desc: "Cold-pressed seasonal fruit juices, Royal Blue & Emerald Apple Mojitos, and spiced tea.",
    icon: "/figma/cat-icon-3.svg",
    href: "/menu?tab=drinks",
  },
  {
    title: "Shakes & Desserts",
    desc: "Traditional Kithul Watalappam, molten Chocolate Lava Cake, rose Faluda and thick shakes.",
    icon: "/figma/cat-icon-4.svg",
    href: "/menu?tab=desserts",
  },
];

const TESTIMONIALS = [
  {
    quoteTitle: "“The best restaurant”",
    body: "Last night we ordered the 6-person Dum Biriyani Heritage Sawan and Devil Prawns — we were blown away. Inviting modern vibe and unforgettable pot flavour.",
    name: "Amir Hassan",
    location: "Regular Guest",
    avatar: "/figma/avatar-1.png",
  },
  {
    quoteTitle: "“Simply delicious”",
    body: "Isnapulla Heritage exceeded expectations on all fronts. From sizzling Seafood Kottu to Chicken Shower Pasta and Kithul Watalappam, every dish is spot on.",
    name: "Shalini Perera",
    location: "Food Enthusiast",
    avatar: "/figma/avatar-2.png",
  },
  {
    quoteTitle: "“One of a kind catering”",
    body: "We booked their team for a family celebration and the Sawans arrived piping hot, generous, and bursting with aroma. Highly recommended!",
    name: "Mohamed Rafiq",
    location: "Event Host",
    avatar: "/figma/avatar-3.png",
  },
];

const SMALL_HIGHLIGHTS = [
  {
    date: "Signature Dish",
    title: "Why our sizzling griddle Chicken & Seafood Kottu hits different",
    image: "/images/menu-kottu.jpg",
  },
  {
    date: "Spicy Favourite",
    title: "Inside the wok: Sweet-heat glaze on our Devil Chicken & Prawns",
    image: "/images/menu-devil.jpg",
  },
  {
    date: "Fusion Comfort",
    title: "Velvety cheese & grilled chicken in our Shower Pasta",
    image: "/images/menu-pasta.jpg",
  },
  {
    date: "Pot Classics",
    title: "Pairing flaky golden Ghee Parata with slow-simmered Chicken Masala",
    image: "/images/menu-masala.jpg",
  },
];

export default function HomePage() {
  const prefersReduced = useReducedMotion();

  return (
    <main>
      {/* 1. CINEMATIC 3D SCROLL-CONTROLLED ENTRANCE HERO */}
      <CinematicHero />

      {/* 2. BROWSE OUR MENU (Figma Node 0:1206 — Bento 2x2 on Mobile, Editorial 4-Col on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[100px] bg-white" data-node-id="0:1206">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <ScrollReveal className="flex items-end justify-between md:block md:text-center mb-6 sm:mb-16">
            <div>
              <span className="md:hidden text-[11px] font-bold uppercase tracking-[0.2em] text-[#AD343E] block mb-1">
                Taste of the Pot
              </span>
              <h2 className="font-playfair font-medium text-[28px] min-[400px]:text-3xl sm:text-[44px] md:text-[55px] leading-tight md:leading-[60.5px] break-words text-[#2C2F24]">
                Browse Our Menu
              </h2>
            </div>
            <Link
              href="/menu"
              className="md:hidden inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#AD343E] shrink-0 pb-1"
            >
              All 60+
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </ScrollReveal>

          {/* MOBILE UI: Compact 2x2 Bento Category Tiles */}
          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid grid-cols-2 gap-3 md:hidden"
          >
            {BROWSE_CATEGORIES.map((cat, idx) => (
              <motion.div key={`mob-${cat.title}`} variants={fadeUpItemVariants}>
                <Link
                  href={cat.href}
                  className="h-full rounded-[18px] bg-[#F9F9F7] border border-[#DBDFD0] p-4 flex flex-col justify-between gap-3 active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="relative w-12 h-12 rounded-full bg-white border border-[#DBDFD0]/80 flex items-center justify-center shrink-0">
                      {idx === 0 ? (
                        <Image src={cat.icon} alt={cat.title} width={26} height={27} />
                      ) : (
                        <Image src={cat.icon} alt={cat.title} width={44} height={44} />
                      )}
                    </div>
                    <span className="w-7 h-7 rounded-full bg-white border border-[#DBDFD0] flex items-center justify-center text-[#AD343E]">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[15px] leading-snug text-[#2C2F24] mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-[#737865] line-clamp-2">
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* DESKTOP & TABLET UI: Original 4-Column Cards */}
          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {BROWSE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                variants={fadeUpItemVariants}
                className="rounded-[12px] border-[1.5px] border-[#DBDFD0] bg-white px-7 py-10 flex flex-col items-center text-center hover:border-[#AD343E] hover:shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-all duration-300 group"
              >
                <div className="relative w-[100px] h-[100px] rounded-full bg-[#F3F3F0] flex items-center justify-center mb-7 transition-transform duration-300 group-hover:scale-105">
                  {idx === 0 ? (
                    <Image
                      src={cat.icon}
                      alt={cat.title}
                      width={48}
                      height={50}
                    />
                  ) : (
                    <Image
                      src={cat.icon}
                      alt={cat.title}
                      width={100}
                      height={100}
                    />
                  )}
                </div>

                <h3 className="font-bold text-[24px] leading-[30px] tracking-[-0.72px] text-[#2C2F24] mb-4">
                  {cat.title}
                </h3>
                <p className="text-[#414536] text-base leading-6 mb-7 flex-1">
                  {cat.desc}
                </p>
                <Link
                  href={cat.href}
                  className="font-bold text-base text-[#AD343E] hover:underline underline-offset-4"
                >
                  Explore Menu
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. ABOUT + OVERLAPPING VISIT CARD (App Card on Mobile, Editorial Overlap on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[120px] bg-[#F9F9F7]" data-node-id="0:1180">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          {/* MOBILE UI */}
          <ScrollReveal className="md:hidden space-y-5">
            <div className="rounded-[22px] overflow-hidden bg-white border border-[#DBDFD0] shadow-sm">
              <div className="relative h-[210px]">
                <Image
                  src="/figma/about-wrap.png"
                  alt="Freshly prepared wraps and signature plates"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 px-3 py-1 rounded-full bg-[#AD343E] text-white text-[11px] font-bold uppercase tracking-wider">
                  Dharga Town • Main Street
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h2 className="font-playfair font-medium text-2xl leading-tight text-[#2C2F24]">
                  We craft bold pot flavours for your crew.
                </h2>
                <p className="text-sm leading-relaxed text-[#414536]">
                  Roaring woks, sizzling Kottu griddles, and aromatic 4 &amp; 6
                  person Dum Biriyani Sawans — prepared hot to order.
                </p>
              </div>

              {/* Compact Charcoal Visit Bar */}
              <div className="bg-[#474747] text-white p-4 space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-[#F9F9F7]">
                  <MapPin className="w-4 h-4 text-[#dfc085] shrink-0" />
                  <span>75B Main Street, Dharga Town 12090</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="tel:+94777262090"
                    className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#dfc085]" />
                    Call Now
                  </a>
                  <Link
                    href="/about"
                    className="py-2.5 px-3 rounded-xl bg-[#AD343E] text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    Our Story
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* DESKTOP & TABLET UI */}
          <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="left" className="lg:col-span-6 relative pb-12 sm:pb-16">
              <div className="relative h-[300px] min-[400px]:h-[360px] sm:h-[566px] w-full sm:w-[90%] rounded-[12px] overflow-hidden">
                <Image
                  src="/figma/about-wrap.png"
                  alt="Freshly prepared wraps and signature plates"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="sm:absolute sm:right-0 sm:bottom-0 mt-[-60px] sm:mt-0 mx-3 min-[400px]:mx-4 sm:mx-0 bg-[#474747] text-white rounded-[12px] p-6 min-[400px]:p-8 sm:p-11 max-w-[411px] shadow-xl relative z-10">
                <h3 className="font-bold text-[24px] leading-[30px] tracking-[-0.72px] mb-7">
                  Come and visit us
                </h3>
                <div className="space-y-5 text-[#F9F9F7] text-base leading-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 shrink-0 mt-1 text-[#DBDFD0]" />
                    <span className="min-w-0 break-words">+94 77 726 2090 / +94 34 227 0167</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 shrink-0 mt-1 text-[#DBDFD0]" />
                    <a
                      href="https://www.facebook.com/profile.php?id=100063953413099"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 break-all sm:break-words hover:underline"
                    >
                      facebook.com/IsnapullaHeritage
                    </a>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 shrink-0 mt-1 text-[#DBDFD0]" />
                    <span className="min-w-0 break-words">75B Main Street, Dharga Town 12090, Sri Lanka</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-6 space-y-6">
              <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[44px] md:text-[55px] leading-tight md:leading-[60.5px] break-words text-[#2C2F24]">
                We craft bold pot flavours for your crew.
              </h2>
              <p className="font-medium text-lg leading-7 text-[#2C2F24]">
                Isnapulla Heritage isn&apos;t an old-fashioned dining room — we&apos;re a
                vibrant contemporary kitchen where roaring woks, sizzling Kottu
                griddles, and aromatic Biriyani pots come together.
              </p>
              <p className="text-base leading-6 text-[#414536]">
                Whether you&apos;re sharing a 6-person Dum Biriyani Sawan with family,
                dropping in for creamy Chicken Shower Pasta and craft Mojitos, or
                booking our catering team for a celebration, every plate honours our
                promise: <strong>Taste of the Pot</strong>.
              </p>
              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex btn-figma-outline px-8 py-4 text-base"
                >
                  More About Us
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE EVENTS & CATERING SHOWCASE (Figma Node 0:1147) */}
      <EventsShowcase />

      {/* 5. POT-FRESH COLLAGE (Swipeable Kitchen Strip on Mobile, Collage on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[120px] bg-[#F9F9F7]" data-node-id="0:1119">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          {/* MOBILE UI */}
          <ScrollReveal className="md:hidden space-y-5">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#AD343E] block">
                Hot From The Pot
              </span>
              <h2 className="font-playfair font-medium text-[28px] leading-tight text-[#2C2F24]">
                Pot-Fresh Takeaway &amp; Catering
              </h2>
              <p className="text-sm text-[#414536] leading-relaxed">
                From Set Menus at Rs. 1,190 to 6-person Dum Biriyani Sawans, packed piping hot.
              </p>
            </div>

            <div className="mobile-snap-rail flex gap-3 overflow-x-auto -mx-4 px-4 pb-1">
              {[
                { src: "/figma/chef-cooking.png", alt: "Chef plating fresh dish", tag: "Freshly Plated" },
                { src: "/figma/delivery-curry.png", alt: "Hot pot curry", tag: "Slow-Simmered" },
                { src: "/figma/delivery-grill.png", alt: "Sizzling platter", tag: "High-Heat Wok" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="relative w-[68vw] max-w-[260px] h-[190px] shrink-0 snap-center rounded-[18px] overflow-hidden border border-[#DBDFD0]"
                >
                  <Image src={img.src} alt={img.alt} fill sizes="260px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                    {img.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {[
                { icon: Clock, text: "Prepared fresh & fast to order" },
                { icon: Tag, text: "Best Sawan & Set Menu value" },
                { icon: ShoppingCart, text: "Pre-order Tray & Catering ready" },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.text}
                    className="flex items-center gap-3.5 p-3 rounded-[14px] bg-white border border-[#DBDFD0]"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#AD343E] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-sm text-[#2C2F24]">
                      {feat.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* DESKTOP & TABLET UI */}
          <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal
              direction="left"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
            >
              <div className="sm:col-span-7 relative h-[300px] min-[400px]:h-[360px] sm:h-[600px] rounded-[12px] overflow-hidden">
                <Image
                  src="/figma/chef-cooking.png"
                  alt="Chef plating fresh dish"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-5 space-y-6 sm:pt-7">
                <div className="relative h-[220px] min-[400px]:h-[260px] sm:h-[333px] rounded-[12px] overflow-hidden">
                  <Image
                    src="/figma/delivery-curry.png"
                    alt="Hot pot curry"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[180px] min-[400px]:h-[220px] sm:h-[240px] rounded-[12px] overflow-hidden">
                  <Image
                    src="/figma/delivery-grill.png"
                    alt="Sizzling platter"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-5 space-y-8">
              <div className="space-y-5">
                <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[44px] md:text-[55px] leading-tight md:leading-[60.5px] break-words text-[#2C2F24]">
                  Pot-Fresh Takeaway &amp; Catering in City
                </h2>
                <p className="text-[#414536] text-base leading-6">
                  From single Set Menus at Rs. 1,190 to 6-person Dum Biriyani
                  Sawans, every order is cooked fresh to order and packed hot.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: Clock, text: "Prepared fresh & fast to order" },
                  { icon: Tag, text: "Best Sawan & Set Menu value" },
                  { icon: ShoppingCart, text: "Pre-order Tray & Catering available" },
                ].map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div key={feat.text} className="flex items-center gap-4 sm:gap-5">
                      <div className="w-[34px] h-[34px] rounded-full bg-[#AD343E] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-lg sm:text-[20px] text-[#2C2F24]">
                        {feat.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. WHAT OUR CUSTOMERS SAY (Horizontal Snap Cards on Mobile, 3-Col Grid on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[120px] bg-white" data-node-id="0:1076">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <ScrollReveal className="flex items-end justify-between md:block md:text-center mb-6 sm:mb-16">
            <h2 className="font-playfair font-medium text-[28px] min-[400px]:text-3xl sm:text-[44px] md:text-[55px] leading-tight md:leading-[60.5px] break-words text-[#2C2F24]">
              What Our Customers Say
            </h2>
            <span className="md:hidden text-[11px] font-medium text-[#737865] shrink-0 pb-1">
              Swipe →
            </span>
          </ScrollReveal>

          {/* MOBILE UI: Swipeable Review Carousel */}
          <div className="md:hidden mobile-snap-rail flex gap-3.5 overflow-x-auto -mx-4 px-4 pb-2">
            {TESTIMONIALS.map((t) => (
              <div
                key={`mob-${t.name}`}
                className="w-[82vw] max-w-[320px] shrink-0 snap-center rounded-[18px] bg-[#F9F9F7] border border-[#DBDFD0]/70 p-5 flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="font-bold text-lg text-[#AD343E] mb-3">
                    {t.quoteTitle}
                  </h3>
                  <p className="text-[#414536] text-sm leading-relaxed">
                    {t.body}
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-[#DBDFD0]">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover shrink-0 w-12 h-12"
                  />
                  <div>
                    <div className="font-bold text-sm text-[#2C2F24]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#737865]">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP & TABLET UI */}
          <motion.div
            variants={staggerContainerVariants}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUpItemVariants}
                className="rounded-[12px] bg-[#F9F9F7] p-6 sm:p-9 flex flex-col justify-between md:last:col-span-2 lg:last:col-span-1"
              >
                <div>
                  <h3 className="font-bold text-[24px] leading-[30px] tracking-[-0.72px] text-[#AD343E] mb-6">
                    {t.quoteTitle}
                  </h3>
                  <p className="text-[#414536] text-base sm:text-[18px] leading-7 sm:leading-[28px] pb-8 border-b border-[#DBDFD0]">
                    {t.body}
                  </p>
                </div>

                <div className="flex items-center gap-5 pt-8">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={70}
                    height={70}
                    className="rounded-full object-cover shrink-0 w-14 h-14 sm:w-[70px] sm:h-[70px]"
                  />
                  <div>
                    <div className="font-bold text-base text-[#2C2F24]">
                      {t.name}
                    </div>
                    <div className="text-base text-[#414536]">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. OUR STORIES & HIGHLIGHTS (Compact App Feed on Mobile, Editorial Collage on Desktop) */}
      <section className="py-12 sm:py-24 lg:py-[120px] bg-[#F9F9F7]" data-node-id="0:1022">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <ScrollReveal className="flex items-end sm:items-center justify-between gap-4 mb-6 sm:mb-16">
            <h2 className="font-playfair font-medium text-[28px] min-[400px]:text-3xl sm:text-[44px] md:text-[55px] leading-tight md:leading-[60.5px] break-words text-[#2C2F24]">
              Our Stories &amp; Highlights
            </h2>
            <Link
              href="/pages"
              className="hidden sm:inline-flex btn-figma-primary px-8 py-4 text-base w-fit shrink-0"
            >
              Read All Articles
            </Link>
            <Link
              href="/pages"
              className="sm:hidden inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#AD343E] shrink-0 pb-1"
            >
              View All
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </ScrollReveal>

          {/* MOBILE UI: Featured Card + Compact List Rows */}
          <div className="lg:hidden space-y-3.5">
            <Link
              href="/pages"
              className="block rounded-[18px] bg-white border border-[#DBDFD0] overflow-hidden shadow-xs active:scale-[0.99] transition-transform"
            >
              <div className="relative h-[200px]">
                <Image
                  src="/images/hero-feast.jpg"
                  alt="Dum Biriyani Heritage Sawan Feast"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/92 text-[#AD343E] text-[11px] font-bold">
                  House Signature
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="font-bold text-base text-[#2C2F24] leading-snug">
                  The craft behind our 4 &amp; 6 Person Dum Biriyani Heritage Sawan
                </h3>
                <p className="text-xs text-[#737865] line-clamp-2">
                  Layered with fragrant basmati rice, spiced roast chicken or beef, Malay pickle &amp; Maldive fish sambal.
                </p>
              </div>
            </Link>

            <div className="space-y-2.5">
              {SMALL_HIGHLIGHTS.map((card) => (
                <Link
                  key={`mob-${card.title}`}
                  href="/pages"
                  className="flex items-center gap-3.5 p-2.5 rounded-[16px] bg-white border border-[#DBDFD0]/80 active:scale-[0.99] transition-transform"
                >
                  <div className="relative w-20 h-20 rounded-[12px] overflow-hidden shrink-0">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#AD343E] mb-0.5">
                      {card.date}
                    </div>
                    <h4 className="font-bold text-sm text-[#2C2F24] leading-snug line-clamp-2">
                      {card.title}
                    </h4>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#737865] shrink-0 mr-1" />
                </Link>
              ))}
            </div>
          </div>

          {/* DESKTOP UI */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-6">
            <ScrollReveal
              direction="up"
              className="lg:col-span-6 rounded-[12px] bg-white figma-card-shadow overflow-hidden flex flex-col group"
            >
              <div className="relative h-[240px] min-[400px]:h-[280px] sm:h-[456px] overflow-hidden">
                <Image
                  src="/images/hero-feast.jpg"
                  alt="Dum Biriyani Heritage Sawan Feast"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-10 space-y-4 flex-1">
                <div className="text-[#737865] font-medium text-base">
                  House Signature • Heritage Sawan
                </div>
                <h3 className="font-medium text-[20px] leading-[26px] text-[#2C2F24]">
                  The craft behind our 4 &amp; 6 Person Dum Biriyani Heritage Sawan
                  feast
                </h3>
                <p className="text-[#414536] text-base leading-6">
                  Layered with fragrant basmati rice, spiced roast chicken or beef,
                  sweet pineapple, Malay pickle, Maldive fish sambal, and boiled eggs
                  for the ultimate table centrepiece.
                </p>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SMALL_HIGHLIGHTS.map((card, i) => (
                <ScrollReveal
                  key={card.title}
                  delay={i * 0.08}
                  className="rounded-[12px] bg-white figma-card-shadow overflow-hidden group flex flex-col"
                >
                  <div className="relative h-[200px] overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <div className="text-[#737865] font-medium text-sm">
                      {card.date}
                    </div>
                    <h4 className="font-medium text-[19px] leading-[26px] text-[#2C2F24]">
                      {card.title}
                    </h4>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
