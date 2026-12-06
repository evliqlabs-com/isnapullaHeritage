"use client";

import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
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
  const router = useRouter();
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false);
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
    formatPrice,
  } = useOrder();

  const handleProceed = () => {
    setDrawerOpen(false);
    router.push("/book");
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
            className="fixed inset-0 bg-[#2C2F24]/55 backdrop-blur-xs z-[75]"
          />

          <motion.aside
            initial={isMobile ? { y: "100%" } : { x: "100%" }}
            animate={isMobile ? { y: 0 } : { x: 0 }}
            exit={isMobile ? { y: "100%" } : { x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className={
              isMobile
                ? "fixed inset-x-0 bottom-0 max-h-[86dvh] bg-white rounded-t-[26px] border-t border-[#DBDFD0] z-[80] flex flex-col shadow-2xl pb-[env(safe-area-inset-bottom)]"
                : "fixed top-0 right-0 bottom-0 w-full max-w-md bg-white border-l border-[#DBDFD0] z-[80] flex flex-col shadow-2xl"
            }
          >
            {/* Mobile Sheet Drag Handle */}
            {isMobile && (
              <div className="flex justify-center pt-2.5 pb-1 bg-[#F9F9F7] rounded-t-[26px]">
                <span className="w-10 h-1 rounded-full bg-[#DBDFD0]" />
              </div>
            )}

            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-5 border-b border-[#DBDFD0] bg-[#F9F9F7]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#AD343E]/10 flex items-center justify-center text-[#AD343E] shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-[#2C2F24]">
                    Your Order Tray
                  </h3>
                  <p className="text-xs text-[#737865] truncate">
                    Pre-select dishes for dine-in, takeaway, or catering
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close tray"
                className="w-9 h-9 rounded-full hover:bg-[#DBDFD0]/50 text-[#414536] inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 sm:py-5 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-14 sm:py-20">
                  <ShoppingBag className="w-12 h-12 text-[#DBDFD0] mx-auto mb-4" />
                  <p className="font-display font-semibold text-xl text-[#2C2F24] mb-1">
                    Your tray is empty
                  </p>
                  <p className="text-sm text-[#737865] max-w-xs mx-auto">
                    Browse our menu and add your favourite Sawans, Kottu, or drinks.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.key}
                    className="p-3.5 sm:p-4 rounded-[14px] bg-[#F9F9F7] border border-[#DBDFD0] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#2C2F24] truncate">
                        {item.name}
                      </div>
                      {item.variantLabel && (
                        <div className="text-xs font-medium text-[#AD343E] mt-0.5">
                          {item.variantLabel}
                        </div>
                      )}
                      <div className="text-xs text-[#414536] mt-1">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        className="w-8 h-8 rounded-full bg-white border border-[#DBDFD0] hover:border-[#2C2F24] flex items-center justify-center text-[#2C2F24] cursor-pointer active:scale-95"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-[#2C2F24]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        className="w-8 h-8 rounded-full bg-white border border-[#DBDFD0] hover:border-[#2C2F24] flex items-center justify-center text-[#2C2F24] cursor-pointer active:scale-95"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="p-2 text-[#737865] hover:text-[#AD343E] transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 sm:p-6 border-t border-[#DBDFD0] bg-[#F9F9F7] space-y-3.5 sm:space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#414536]">
                    Estimated Total
                  </span>
                  <span className="font-ui tabular-nums text-xl sm:text-2xl font-bold text-[#AD343E]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="px-4 sm:px-5 py-3.5 rounded-full border border-[#DBDFD0] hover:border-[#2C2F24] text-xs font-bold text-[#2C2F24] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleProceed}
                    className="flex-1 btn-figma-primary py-3.5 px-4 sm:px-6 text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Attach to Booking
                    <ArrowRight className="w-4 h-4 shrink-0" />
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
