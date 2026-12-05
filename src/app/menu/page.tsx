"use client";

import { Suspense, useState, useMemo } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  Plus,
  Check,
  Flame,
  FileImage,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  ALL_MENU_ITEMS,
  FIGMA_MENU_TABS,
  FigmaMenuGroup,
  MenuItem,
} from "@/data/menuData";
import { useOrder } from "@/context/OrderContext";
import { ScrollReveal, EASE_OUT_EXPO } from "@/components/MotionPrimitives";

const ORDER_CHANNELS = [
  { title: "Dine-In", sub: "Contemporary Seating", accent: "#2C2F24" },
  { title: "Takeaway", sub: "Hot From The Pot", accent: "#AD343E" },
  { title: "4-Person Sawan", sub: "Family Sharing", accent: "#2C2F24" },
  { title: "6-Person Sawan", sub: "Grand Feast", accent: "#AD343E" },
  { title: "Event Catering", sub: "Weddings & Parties", accent: "#2C2F24" },
  { title: "Set Menus", sub: "From Rs. 1,190", accent: "#AD343E" },
  { title: "Facebook Desk", sub: "Direct Inquiries", accent: "#1877F2" },
  { title: "Order Tray", sub: "Instant Estimate", accent: "#2C2F24" },
  { title: "Group Bookings", sub: "Reserve Ahead", accent: "#AD343E" },
];

const MENU_CARD_PAGES = [
  { src: "/images/menu-card-1.jpg", label: "Page 1 — Rice, Sawans & Drinks" },
  { src: "/images/menu-card-2.jpg", label: "Page 2 — Kottu, Noodles & Specials" },
];

function MenuContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as "all" | FigmaMenuGroup) || "all";
  const validInitial = FIGMA_MENU_TABS.some((t) => t.id === initialTab)
    ? initialTab
    : "all";

  const [selectedTab, setSelectedTab] = useState<"all" | FigmaMenuGroup>(
    validInitial
  );
  const [query, setQuery] = useState("");
  const [variantMap, setVariantMap] = useState<Record<string, number>>({});
  const [addedKey, setAddedKey] = useState<string | null>(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardPage, setCardPage] = useState(0);

  const prefersReduced = useReducedMotion();
  const { addItem } = useOrder();

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_MENU_ITEMS.filter((item) => {
      if (selectedTab !== "all" && item.group !== selectedTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        (item.variants?.some((v) => v.label.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [selectedTab, query]);

  const handleAdd = (item: MenuItem) => {
    const vIdx = variantMap[item.id] ?? 0;
    const activeVariant = item.variants?.[vIdx];
    const price = activeVariant ? activeVariant.price : item.price ?? 0;
    const key = activeVariant ? `${item.id}:${activeVariant.label}` : item.id;

    addItem({
      key,
      name: item.name,
      variantLabel: activeVariant?.label,
      price,
    });

    setAddedKey(key);
    setTimeout(() => {
      setAddedKey((curr) => (curr === key ? null : curr));
    }, 1000);
  };

  return (
    <>
      {/* TOP MENU SECTION (Figma Node 0:709) */}
      <section className="pt-12 sm:pt-20 pb-16 sm:pb-24 bg-white" data-node-id="0:709">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          {/* Heading */}
          <div className="text-center max-w-[620px] mx-auto mb-9 sm:mb-12">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="font-playfair font-normal text-4xl min-[380px]:text-5xl sm:text-[80px] lg:text-[100px] leading-none text-[#2C2F24] mb-4 sm:mb-5"
            >
              Our Menu
            </motion.h1>
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="text-[#495460] text-base sm:text-lg leading-7"
            >
              Every dish from our official Isnapulla Heritage menu card — cooked
              fresh in the pot with bold spices and generous portions.
            </motion.p>

            {/* Search + Original Menu Card Viewer */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-[#737865] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Kottu, Biriyani, Mojito, Watalappam..."
                  className="w-full h-[48px] rounded-full border border-[#DBDFD0] focus:border-[#AD343E] pl-11 pr-10 text-base sm:text-sm text-[#2C2F24] placeholder-[#737865] focus:outline-none transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#737865] hover:text-[#2C2F24] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setCardPage(0);
                  setCardModalOpen(true);
                }}
                className="h-[48px] px-5 rounded-full border border-[#DBDFD0] hover:border-[#2C2F24] text-xs font-bold uppercase tracking-wider text-[#2C2F24] inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                <FileImage className="w-4 h-4 text-[#AD343E]" />
                View Menu Card
              </button>
            </div>
          </div>

          {/* Figma Pill Tabs (swipeable on mobile, wrapped on tablet/desktop) */}
          <div className="flex sm:flex-wrap items-center sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-10 sm:mb-14 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FIGMA_MENU_TABS.map((tab) => {
              const active = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTab(tab.id)}
                  className={`shrink-0 snap-start min-w-[96px] sm:min-w-[110px] h-[44px] sm:h-[48px] px-5 sm:px-6 rounded-[50px] text-sm sm:text-base font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#AD343E] text-white shadow-md"
                      : "bg-white border border-[#DBDFD0] text-[#2C2F24] hover:border-[#AD343E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Figma 4-Column Dish Cards Grid (Node 0:713) */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 rounded-[12px] bg-[#F9F9F7] border border-[#DBDFD0]">
              <p className="font-playfair text-2xl text-[#2C2F24] mb-2">
                No dishes found
              </p>
              <p className="text-sm text-[#737865]">
                Try clearing your search or selecting &ldquo;All&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => {
                const vIdx = variantMap[item.id] ?? 0;
                const activeVariant = item.variants?.[vIdx];
                const price = activeVariant
                  ? activeVariant.price
                  : item.price ?? 0;
                const itemKey = activeVariant
                  ? `${item.id}:${activeVariant.label}`
                  : item.id;
                const isAdded = addedKey === itemKey;

                return (
                  <motion.div
                    layout={!prefersReduced}
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-[12px] border-[1.5px] border-[#DBDFD0] bg-white overflow-hidden flex flex-col hover:border-[#AD343E] hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)] transition-all group"
                  >
                    {/* Top 230px Photo */}
                    <div className="relative h-[230px] overflow-hidden bg-[#F9F9F7]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#AD343E] text-white text-xs font-bold shadow-xs">
                          {item.badge}
                        </span>
                      )}
                      {item.spicy && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#AD343E] text-xs font-bold inline-flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-current" />
                          Spicy
                        </span>
                      )}
                    </div>

                    {/* Centered Price, Title, Description & Variant Controls */}
                    <div className="p-6 text-center flex-1 flex flex-col justify-between">
                      <div>
                        <div className="font-bold text-[24px] leading-[30px] tracking-[-0.72px] text-[#AD343E] mb-2">
                          Rs. {price.toLocaleString()}
                        </div>
                        <h3 className="font-bold text-[20px] leading-[26px] text-[#2C2F24] mb-2.5">
                          {item.name}
                        </h3>
                        <p className="text-[#414536] text-sm leading-5 mb-4">
                          {item.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-2">
                        {item.variants && item.variants.length > 0 && (
                          <div className="flex flex-wrap justify-center gap-1.5">
                            {item.variants.map((v, idx) => (
                              <button
                                key={v.label}
                                type="button"
                                onClick={() =>
                                  setVariantMap((prev) => ({
                                    ...prev,
                                    [item.id]: idx,
                                  }))
                                }
                                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                  vIdx === idx
                                    ? "bg-[#2C2F24] text-white"
                                    : "bg-[#F9F9F7] text-[#414536] border border-[#DBDFD0] hover:border-[#2C2F24]"
                                }`}
                              >
                                {v.label}
                              </button>
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleAdd(item)}
                          className={`w-full py-2.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-[#F9F9F7] hover:bg-[#AD343E] text-[#2C2F24] hover:text-white border border-[#DBDFD0] hover:border-[#AD343E]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Added to Tray
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add to Tray
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM WAYS TO ORDER SECTION (Figma Node 0:657) */}
      <section className="py-16 sm:py-24 bg-[#F9F9F7]" data-node-id="0:657">
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-5">
              <h2 className="font-playfair font-medium text-3xl min-[400px]:text-4xl sm:text-[55px] leading-tight sm:leading-[60.5px] text-[#2C2F24]">
                Order direct or book for events
              </h2>
              <p className="text-[#414536] text-base leading-6">
                Build your pre-order using our interactive Tray, visit us for
                dine-in &amp; takeaway, or arrange 4 &amp; 6 person Heritage Sawans
                for your next gathering.
              </p>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              className="lg:col-span-8 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5"
            >
              {ORDER_CHANNELS.map((ch) => (
                <div
                  key={ch.title}
                  className="h-[84px] sm:h-[90px] rounded-[12px] bg-white border border-[#F9F9F7] figma-card-shadow px-4 sm:px-6 flex flex-col justify-center items-center text-center"
                >
                  <span
                    className="font-bold text-base sm:text-lg tracking-tight"
                    style={{ color: ch.accent }}
                  >
                    {ch.title}
                  </span>
                  <span className="text-xs text-[#737865] mt-0.5">{ch.sub}</span>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Original Menu Card Modal */}
      <AnimatePresence>
        {cardModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCardModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs z-[85] flex items-center justify-center p-2.5 sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full max-h-[92dvh] overflow-y-auto bg-white rounded-[16px] p-3 sm:p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-3 px-1 sm:px-2">
                <div className="min-w-0">
                  <span className="font-bold text-xs sm:text-sm text-[#2C2F24] uppercase tracking-wider block truncate">
                    Isnapulla Heritage — Official Printed Menu Card
                  </span>
                  <span className="sm:hidden text-[11px] text-[#737865] block mt-0.5">
                    Swipe sideways on the card to zoom &amp; read prices →
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCardModalOpen(false)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full hover:bg-[#F9F9F7] text-[#2C2F24] inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative rounded-[12px] overflow-x-auto sm:overflow-hidden bg-black">
                <div className="relative min-w-[680px] sm:min-w-0 w-full aspect-[1024/486]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={cardPage}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={MENU_CARD_PAGES[cardPage].src}
                        alt={`Isnapulla Heritage Menu Card — ${MENU_CARD_PAGES[cardPage].label}`}
                        fill
                        sizes="(max-width: 640px) 720px, 95vw"
                        className="object-contain"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCardPage((p) => (p + MENU_CARD_PAGES.length - 1) % MENU_CARD_PAGES.length)
                  }
                  aria-label="Previous page"
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#AD343E] text-white items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCardPage((p) => (p + 1) % MENU_CARD_PAGES.length)}
                  aria-label="Next page"
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#AD343E] text-white items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 sm:pt-4 px-1 sm:px-2">
                <div className="flex flex-wrap gap-2">
                  {MENU_CARD_PAGES.map((page, idx) => (
                    <button
                      key={page.src}
                      type="button"
                      onClick={() => setCardPage(idx)}
                      className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                        cardPage === idx
                          ? "bg-[#2C2F24] text-white"
                          : "bg-[#F9F9F7] text-[#414536] border border-[#DBDFD0] hover:border-[#2C2F24]"
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>
                <a
                  href={MENU_CARD_PAGES[cardPage].src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider text-[#AD343E] hover:underline self-start sm:self-auto"
                >
                  Open full size ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function MenuPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="py-32 text-center font-playfair text-2xl text-[#2C2F24]">
            Loading Menu...
          </div>
        }
      >
        <MenuContent />
      </Suspense>
    </main>
  );
}
