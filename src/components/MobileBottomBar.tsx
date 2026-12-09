"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, UtensilsCrossed, CalendarCheck, ShoppingBag, MapPin } from "lucide-react";
import { useOrder } from "@/context/OrderContext";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isHome = pathname === "/";
  const [homeRevealed, setHomeRevealed] = useState(false);
  const { totalCount, setDrawerOpen, drawerOpen } = useOrder();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScroll = () => {
      const y = window.scrollY;
      if (reducedMotion) {
        setHomeRevealed(true);
        return;
      }
      setHomeRevealed((prev) => (prev ? y > 20 : y > 50));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (isAdmin) return null;

  const hiddenOnHeroStart = isHome && !homeRevealed;

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Menu", href: "/menu", icon: UtensilsCrossed },
    { label: "Book", href: "/book", icon: CalendarCheck, highlight: true },
    { label: "Visit", href: "/contact", icon: MapPin },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className={`md:hidden fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-1 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hiddenOnHeroStart
          ? "opacity-0 translate-y-full"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-[24px] bg-white/92 backdrop-blur-xl border border-[#DBDFD0]/90 shadow-[0_10px_36px_rgba(44,47,36,0.16)] px-2 py-1.5 grid grid-cols-5 items-center gap-1">
        {navItems.slice(0, 2).map((item) => {
          const Icon = item.icon;
          const active = !drawerOpen && pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center py-1.5 rounded-[16px] text-[10px] font-bold tracking-wide transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="mobileDockActive"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[16px] bg-[#F9F9F7] border border-[#DBDFD0] -z-10"
                />
              )}
              <Icon
                className={`w-[19px] h-[19px] mb-0.5 transition-colors ${
                  active ? "text-[#AD343E]" : "text-[#414536]"
                }`}
              />
              <span className={active ? "text-[#AD343E]" : "text-[#414536]"}>
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Center Highlighted Book Action */}
        <Link
          href="/book"
          className={`flex flex-col items-center justify-center py-1.5 rounded-[18px] text-[10px] font-bold tracking-wide transition-transform active:scale-95 shadow-md ${
            pathname === "/book"
              ? "bg-[#2C2F24] text-white"
              : "bg-[#AD343E] text-white"
          }`}
        >
          <CalendarCheck className="w-[19px] h-[19px] mb-0.5" />
          <span>Book</span>
        </Link>

        {/* Order Tray Button */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center py-1.5 rounded-[16px] text-[10px] font-bold tracking-wide cursor-pointer"
        >
          {drawerOpen && (
            <motion.span
              layoutId="mobileDockActive"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-[16px] bg-[#F9F9F7] border border-[#DBDFD0] -z-10"
            />
          )}
          <div className="relative">
            <ShoppingBag
              className={`w-[19px] h-[19px] mb-0.5 transition-colors ${
                drawerOpen || totalCount > 0 ? "text-[#AD343E]" : "text-[#414536]"
              }`}
            />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#AD343E] text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
                {totalCount}
              </span>
            )}
          </div>
          <span
            className={
              drawerOpen || totalCount > 0 ? "text-[#AD343E]" : "text-[#414536]"
            }
          >
            Tray
          </span>
        </button>

        {/* Visit / Contact */}
        {navItems.slice(3).map((item) => {
          const Icon = item.icon;
          const active = !drawerOpen && pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center py-1.5 rounded-[16px] text-[10px] font-bold tracking-wide transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="mobileDockActive"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[16px] bg-[#F9F9F7] border border-[#DBDFD0] -z-10"
                />
              )}
              <Icon
                className={`w-[19px] h-[19px] mb-0.5 transition-colors ${
                  active ? "text-[#AD343E]" : "text-[#414536]"
                }`}
              />
              <span className={active ? "text-[#AD343E]" : "text-[#414536]"}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
