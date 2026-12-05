"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, ShoppingBag, Menu, X } from "lucide-react";
import { useOrder } from "@/context/OrderContext";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Pages", href: "/pages" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [homeRevealed, setHomeRevealed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useOrder();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (reducedMotion) {
        setHomeRevealed(true);
        return;
      }
      const revealThreshold = 50;
      const hideThreshold = 20;
      setHomeRevealed((prev) =>
        prev ? y > hideThreshold : y > revealThreshold
      );
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const hiddenOnHeroStart = isHome && !homeRevealed;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hiddenOnHeroStart
          ? "opacity-0 -translate-y-full blur-[4px] pointer-events-none"
          : "opacity-100 translate-y-0 blur-0 pointer-events-auto"
      }`}
    >
      {/* Figma Top Utility Bar (#474747, 45px height — Desktop & Tablet only for sleek Mobile App Header) */}
      <div className="hidden md:block bg-[#474747] text-[#F9F9F7] text-xs sm:text-sm">
        <div className="max-w-[1296px] mx-auto px-3.5 sm:px-6 h-9 sm:h-[45px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-7 min-w-0 overflow-hidden">
            <a
              href="tel:+94777262090"
              className="flex items-center gap-1.5 sm:gap-2 hover:text-[#DBDFD0] transition-colors truncate"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F9F9F7] shrink-0" />
              <span className="truncate">+94 77 726 2090 • Catering Desk</span>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100063953413099"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 hover:text-[#DBDFD0] transition-colors truncate"
            >
              <Mail className="w-4 h-4 text-[#F9F9F7] shrink-0" />
              <span>Isnapulla Heritage • Taste of the Pot</span>
            </a>
          </div>

          {/* 4 Circular Social Icons */}
          <div className="flex items-center gap-1.5 shrink-0">
            {[
              {
                label: "Facebook",
                href: "https://www.facebook.com/profile.php?id=100063953413099",
                svg: (
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                ),
              },
              {
                label: "Instagram",
                href: "https://www.facebook.com/profile.php?id=100063953413099",
                svg: (
                  <>
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </>
                ),
              },
              {
                label: "X",
                href: "https://www.facebook.com/profile.php?id=100063953413099",
                svg: (
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                ),
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="w-[27px] h-[27px] rounded-full bg-[#F9F9F7]/12 hover:bg-[#AD343E] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {soc.svg}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Figma Main Navigation Row */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.06)] py-2.5 sm:py-3"
            : "bg-[#F9F9F7] py-3 sm:py-4"
        }`}
      >
        <div className="max-w-[1296px] mx-auto px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 sm:gap-3 group min-w-0"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#AD343E] shadow-xs transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/logo.jpg"
                alt="Isnapulla Heritage Logo"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight min-w-0">
              <span className="font-playfair font-semibold italic text-[17px] min-[380px]:text-xl sm:text-[26px] tracking-[-0.4px] text-[#474747] block truncate">
                Isnapulla Heritage
              </span>
              <span className="text-[9px] min-[380px]:text-[11px] font-medium tracking-[0.13em] sm:tracking-[0.18em] uppercase text-[#AD343E] block truncate">
                Taste of the Pot
              </span>
            </div>
          </Link>

          {/* Center Nav Pills (#DBDFD0 active pill from Figma) */}
          <nav className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-1.5 rounded-[34px] text-[16px] font-medium text-[#2C2F24] hover:text-[#AD343E] transition-colors"
                >
                  {active && (
                    <motion.span
                      layoutId="figmaNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-[34px] bg-[#DBDFD0] -z-10"
                    />
                  )}
                  <span className={active ? "text-[#2C2F24]" : ""}>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Order Tray */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Mobile Instant Call Pill */}
            <a
              href="tel:+94777262090"
              aria-label="Call Isnapulla Heritage"
              className="md:hidden w-10 h-10 rounded-full bg-[#F9F9F7] border border-[#DBDFD0] text-[#AD343E] inline-flex items-center justify-center active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open order tray"
              className="hidden md:inline-flex relative items-center justify-center gap-2 min-h-[40px] px-3 sm:px-3.5 py-2 rounded-full bg-white border border-[#DBDFD0] hover:border-[#2C2F24] text-[#2C2F24] text-sm font-bold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#AD343E]" />
              <span className="hidden sm:inline">Tray</span>
              {totalCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#AD343E] text-white text-xs font-bold">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              href="/book"
              className="hidden md:inline-flex btn-figma-outline px-6 py-2.5 text-[15px] leading-6"
            >
              Book A Table
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-full bg-white border border-[#DBDFD0] text-[#2C2F24] inline-flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#DBDFD0] shadow-2xl px-4 sm:px-6 py-4 sm:py-5 max-h-[calc(100dvh-90px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base font-medium min-h-[44px] flex items-center justify-between ${
                      active
                        ? "bg-[#DBDFD0] text-[#2C2F24] font-bold"
                        : "text-[#2C2F24] hover:bg-[#F9F9F7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-[#AD343E]" />}
                  </Link>
                );
              })}

              <div className="mt-2 pt-3 border-t border-[#DBDFD0]/70 grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+94777262090"
                  className="px-4 py-3 rounded-xl bg-[#F9F9F7] border border-[#DBDFD0] text-xs font-bold text-[#2C2F24] flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#AD343E]" />
                  Call Desk
                </a>
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="btn-figma-primary py-3 text-center text-xs flex items-center justify-center"
                >
                  Book A Table
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
