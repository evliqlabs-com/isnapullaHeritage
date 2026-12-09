"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/94777262090?text=Hello%20Isnapulla%20Heritage!%20I%27d%20like%20to%20inquire%20about%20a%20table%20or%20order.";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isHome = pathname === "/";
  const [homeRevealed, setHomeRevealed] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScroll = () => {
      if (reduced || !isHome) {
        setHomeRevealed(true);
        return;
      }
      const y = window.scrollY;
      setHomeRevealed((prev) => (prev ? y > 20 : y > 50));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (isAdmin) return null;

  const visible = !isHome || homeRevealed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 group flex items-center gap-2.5"
        >
          <span className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#2C2F24] text-white text-xs font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
            WhatsApp Order &amp; Booking
          </span>

          <span className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-transform duration-200 group-hover:scale-105 active:scale-95">
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
              className="w-6 h-6 md:w-7 md:h-7"
            >
              <path d="M16.01 3.2C9 3.2 3.3 8.9 3.3 15.9c0 2.4.7 4.7 1.9 6.7L3.2 28.8l6.4-1.9c1.9 1.1 4.2 1.7 6.5 1.7 7 0 12.7-5.7 12.7-12.7S23 3.2 16.01 3.2zm0 23.1c-2 0-4-.6-5.7-1.6l-.4-.2-3.8 1.1 1.1-3.7-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6 0-5.8 4.7-10.5 10.6-10.5 5.8 0 10.5 4.7 10.5 10.5.1 5.8-4.7 10.4-10.3 10.4zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z" />
            </svg>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
