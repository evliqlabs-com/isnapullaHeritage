"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useOrder } from "@/context/OrderContext";

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getIsMobile() {
  return window.matchMedia("(max-width: 767px)").matches;
}

export default function OrderDrawer() {
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false);
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    updateQty,
    clearCart,
    subtotal,
    formatPrice,
  } = useOrder();

  const buildWhatsAppHref = () => {
    const lines = items.map((item) => {
      const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
      return `• ${item.quantity}x ${item.name}${variant} — ${formatPrice(
        item.price * item.quantity
      )}`;
    });
    const text = [
      "Hello Isnapulla Heritage! I'd like to inquire about a takeaway / pre-order:",
      "",
      ...lines,
      "",
      `Estimated total: ${formatPrice(subtotal)}`,
    ].join("\n");
    return `https://wa.me/94777262090?text=${encodeURIComponent(text)}`;
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#19140F]/55 backdrop-blur-xs z-[75]"
          />

          <motion.aside
            initial={isMobile ? { y: "100%" } : { x: "100%" }}
            animate={isMobile ? { y: 0 } : { x: 0 }}
            exit={isMobile ? { y: "100%" } : { x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className={
              isMobile
                ? "fixed inset-x-0 bottom-0 max-h-[88dvh] bg-[#F7F1E8] rounded-t-[26px] border-t border-[#E5DAC8] z-[80] flex flex-col shadow-2xl pb-[env(safe-area-inset-bottom)]"
                : "fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#F7F1E8] border-l border-[#E5DAC8] z-[80] flex flex-col shadow-2xl"
            }
          >
            {/* Mobile Sheet Drag Handle */}
            {isMobile && (
              <div className="flex justify-center pt-2.5 pb-1 rounded-t-[26px]">
                <span className="w-10 h-1 rounded-full bg-[#D7CBB8]" />
              </div>
            )}

            {/* Editorial Tray Header */}
            <div className="flex items-start justify-between gap-3 px-5 sm:px-6 pt-4 pb-3">
              <div className="min-w-0 space-y-1.5">
                <div className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E6A38]">
                  TAKEAWAY &nbsp;/&nbsp; PRE-ORDER
                </div>
                <h3 className="font-display font-normal text-[32px] leading-[1.08] text-[#1A1612]">
                  Your tray
                </h3>
                <p className="text-sm text-[#6B5F52] leading-relaxed">
                  Review your selection before you send an order inquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close tray"
                className="w-9 h-9 rounded-full hover:bg-[#EAE0D0] text-[#4F4337] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tray Items */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-3 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-14 sm:py-20">
                  <ShoppingBag className="w-11 h-11 text-[#CFC3B2] mx-auto mb-4" />
                  <p className="font-display font-medium text-2xl text-[#1A1612] mb-1.5">
                    Your tray is empty
                  </p>
                  <p className="text-sm text-[#6B5F52] max-w-xs mx-auto leading-relaxed">
                    Browse our menu and add your favourite Sawans, Kottu, or drinks.
                  </p>
                  <Link
                    href="/menu"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#19140F] text-white px-6 py-3 font-ui text-xs font-semibold"
                  >
                    Browse menu
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.key}
                    className="p-4 rounded-[18px] bg-[#FAF6EF] border border-[#E5DAC8] space-y-3.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-14 h-14 rounded-[12px] overflow-hidden bg-[#EFE7DB] shrink-0">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#8E6A38]">
                            <ShoppingBag className="w-5 h-5" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="font-ui font-semibold text-[15px] text-[#1A1612] leading-snug truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#7B6E60] mt-0.5 truncate">
                          {item.variantLabel
                            ? `${item.variantLabel} · ${formatPrice(item.price)}`
                            : formatPrice(item.price)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-[#EAE0D0]">
                      <span className="text-xs font-medium text-[#6B5F52]">
                        Quantity
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="w-8 h-8 rounded-full bg-white border border-[#DED2BE] hover:border-[#1A1612] flex items-center justify-center text-[#1A1612] cursor-pointer active:scale-95 transition-all"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[16px] text-center font-ui text-sm font-semibold text-[#1A1612] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="w-8 h-8 rounded-full bg-white border border-[#DED2BE] hover:border-[#1A1612] flex items-center justify-center text-[#1A1612] cursor-pointer active:scale-95 transition-all"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-5 sm:px-6 pt-3 pb-6 space-y-3 border-t border-[#E5DAC8]/80 bg-[#F7F1E8]">
                <div className="flex items-center justify-between gap-2 pb-1">
                  <span className="font-ui text-sm font-semibold text-[#1A1612]">
                    Estimated total
                  </span>
                  <span className="font-ui tabular-nums text-base sm:text-lg font-bold text-[#8A5A2B]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-full bg-[#19140F] hover:bg-[#2C241B] text-white py-3.5 px-6 font-ui font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors active:scale-[0.99]"
                >
                  <span>Inquire on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full rounded-full border border-[#C9BBAA] bg-transparent hover:bg-[#EFE7DB]/60 text-[#19140F] py-3.5 px-6 font-ui font-semibold text-sm text-center transition-colors cursor-pointer active:scale-[0.99]"
                >
                  Keep browsing
                </button>

                <div className="flex items-center justify-between pt-1 text-xs text-[#7B6E60]">
                  <Link
                    href="/book"
                    onClick={() => setDrawerOpen(false)}
                    className="hover:text-[#1A1612] underline underline-offset-2"
                  >
                    Attach to table booking
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="hover:text-[#AD343E] cursor-pointer"
                  >
                    Clear tray
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
