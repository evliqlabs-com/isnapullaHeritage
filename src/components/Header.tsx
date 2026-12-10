"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, ShoppingBag, X } from "lucide-react";
import { useOrder } from "@/context/OrderContext";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Offers & Promos", href: "/offers" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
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

  if (isAdmin) return null;

  const isGlassy = isHome && !homeRevealed;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      {/* Figma Top Utility Bar (#474747, collapses smoothly while hero navbar is in glassy mode) */}
      <div
        className={`hidden md:block bg-[#474747] text-[#F9F9F7] text-xs sm:text-sm overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isGlassy ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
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

      {/* Main Navigation Row */}
      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#14100d]/92 backdrop-blur-md border-b border-white/10 py-2.5 ${
          isGlassy
            ? "md:bg-black/20 md:backdrop-blur-md md:border-b md:border-white/15 md:py-3.5"
            : scrolled
            ? "md:bg-white/95 md:backdrop-blur-md md:border-b-0 md:shadow-[0_4px_24px_rgba(0,0,0,0.06)] md:py-3"
            : "md:bg-[#F9F9F7] md:backdrop-blur-none md:border-b-0 md:py-4"
        }`}
      >
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 group min-w-0"
          >
            <div
              className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-0 md:border shadow-xs transition-all duration-300 group-hover:scale-105 shrink-0 ${
                isGlassy ? "md:border-[#c9a66b]/50" : "md:border-[#2C2F24]/15"
              }`}
            >
              <Image
                src="/logo.png"
                alt="Isnapulla Heritage Logo"
                fill
                sizes="48px"
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight min-w-0">
              <span
                className={`font-display font-medium md:font-semibold text-[18px] min-[380px]:text-[20px] sm:text-[25px] tracking-[-0.015em] block truncate transition-colors duration-300 text-[#f6efe3] ${
                  isGlassy ? "md:text-[#f6efe3]" : "md:text-[#2C2F24]"
                }`}
              >
                Isnapulla Heritage
              </span>
              <span
                className={`font-ui text-[9px] min-[380px]:text-[10px] font-semibold tracking-[0.2em] uppercase block truncate transition-colors duration-300 text-[#dfc085] ${
                  isGlassy ? "md:text-[#dfc085]" : "md:text-[#AD343E]"
                }`}
              >
                Taste of the Pot
              </span>
            </div>
          </Link>

          {/* Center Nav Pills */}
          <nav className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-1.5 rounded-[34px] text-[16px] font-medium transition-colors ${
                    isGlassy
                      ? "text-[#f4ece0]/90 hover:text-[#dfc085]"
                      : "text-[#2C2F24] hover:text-[#AD343E]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="figmaNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-[34px] -z-10 transition-colors duration-300 ${
                        isGlassy
                          ? "bg-white/15 border border-[#c9a66b]/45"
                          : "bg-[#DBDFD0]"
                      }`}
                    />
                  )}
                  <span
                    className={
                      active
                        ? isGlassy
                          ? "text-white"
                          : "text-[#2C2F24]"
                        : ""
                    }
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Order Tray */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open order tray"
              className={`hidden md:inline-flex relative items-center justify-center gap-2 min-h-[40px] px-3 sm:px-3.5 py-2 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                isGlassy
                  ? "bg-white/10 hover:bg-white/20 border-white/25 text-[#f6efe3]"
                  : "bg-white border-[#DBDFD0] hover:border-[#2C2F24] text-[#2C2F24]"
              }`}
            >
              <ShoppingBag
                className={`w-4 h-4 ${
                  isGlassy ? "text-[#dfc085]" : "text-[#AD343E]"
                }`}
              />
              <span className="hidden sm:inline">Tray</span>
              {totalCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#AD343E] text-white text-xs font-bold">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              href="/book"
              className={
                isGlassy
                  ? "hidden md:inline-flex rounded-full border-[1.5px] border-[#c9a66b]/75 bg-white/10 hover:bg-[#c9a66b] text-[#f6efe3] hover:text-[#0c0a09] font-bold px-6 py-2.5 text-[15px] leading-6 transition-all"
                  : "hidden md:inline-flex btn-figma-outline px-6 py-2.5 text-[15px] leading-6"
              }
            >
              Book A Table
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`lg:hidden w-10 h-10 rounded-full border inline-flex items-center justify-center cursor-pointer active:scale-95 transition-all bg-[#1c1611]/75 border-[#c9a66b]/45 text-[#f6efe3] ${
                isGlassy
                  ? "md:bg-white/10 md:border-white/25 md:text-[#f6efe3]"
                  : "md:bg-white md:border-[#DBDFD0] md:text-[#2C2F24]"
              }`}
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <span className="flex flex-col gap-[5px] w-4" aria-hidden="true">
                  <span className="h-[1.5px] w-full bg-current rounded-full" />
                  <span className="h-[1.5px] w-full bg-current rounded-full" />
                </span>
              )}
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
            className={`lg:hidden backdrop-blur-xl border-b shadow-2xl px-4 sm:px-6 py-4 sm:py-5 max-h-[calc(100dvh-90px)] overflow-y-auto bg-[#14100d]/95 border-white/10 text-[#f6efe3] ${
              isGlassy
                ? "md:bg-[#120e0b]/92 md:border-white/15 md:text-[#f6efe3]"
                : "md:bg-white/95 md:border-[#DBDFD0] md:text-[#2C2F24]"
            }`}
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
                      isGlassy
                        ? active
                          ? "bg-white/15 text-[#dfc085] font-bold"
                          : "text-[#f6efe3] hover:bg-white/10"
                        : active
                        ? "bg-white/15 text-[#dfc085] font-bold md:bg-[#DBDFD0] md:text-[#2C2F24]"
                        : "text-[#f6efe3] hover:bg-white/10 md:text-[#2C2F24] md:hover:bg-[#F9F9F7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className={`w-2 h-2 rounded-full bg-[#dfc085] ${
                          isGlassy ? "" : "md:bg-[#AD343E]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}

              <div
                className={`mt-2 pt-3 border-t grid grid-cols-2 gap-2.5 border-white/10 ${
                  isGlassy ? "" : "md:border-[#DBDFD0]/70"
                }`}
              >
                <a
                  href="tel:+94777262090"
                  className={`px-4 py-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 bg-white/10 border-white/15 text-[#f6efe3] ${
                    isGlassy
                      ? ""
                      : "md:bg-[#F9F9F7] md:border-[#DBDFD0] md:text-[#2C2F24]"
                  }`}
                >
                  <Phone
                    className={`w-3.5 h-3.5 text-[#dfc085] ${
                      isGlassy ? "" : "md:text-[#AD343E]"
                    }`}
                  />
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
