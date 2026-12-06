"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import {
  staggerContainerVariants,
  fadeUpItemVariants,
  EASE_OUT_EXPO,
} from "@/components/MotionPrimitives";

interface Article {
  id: string;
  category: string;
  title: string;
  image: string;
  excerpt: string;
  details: string[];
}

const ARTICLES: Article[] = [
  {
    id: "dum-biriyani-sawan",
    category: "Heritage Sawan",
    title: "Inside our 4 & 6 Person Dum Biriyani Heritage Sawan",
    image: "/images/menu-sawan.jpg",
    excerpt:
      "Fragrant saffron rice layered with spiced chicken or beef, Malay pickle, Maldive fish sambal, pineapple, and boiled eggs.",
    details: [
      "Our signature Dum Biriyani Heritage Sawan is designed to bring friends and families around one generous platter — available in 4-person (Rs. 4,250 Chicken) and 6-person (Rs. 6,250 Chicken / Rs. 7,250 Beef) feasts.",
      "Every Sawan comes complete with house-made Malay pickle, savoury Maldive fish sambal, caramelized onions, sweet pineapple, and boiled eggs for the quintessential Sri Lankan celebratory balance.",
    ],
  },
  {
    id: "kottu-craft",
    category: "Street-Craft Classics",
    title: "How high-heat griddle rhythm creates our signature Kottu",
    image: "/images/menu-kottu.jpg",
    excerpt:
      "Regular Rotti or String Hopper Kottu tossed with curry leaves, leeks, egg, and rich masala gravy.",
    details: [
      "Available in Regular or 2-Person portions across Vegetable, Egg, Chicken, Beef, Mix, and Sea Food varieties, our Kottu is chopped fresh to order on a blazing iron griddle.",
      "Served alongside extra rich curry gravy and optional fiery chilli paste so every bite hits the right note.",
    ],
  },
  {
    id: "devilled-glaze",
    category: "Devil Specials",
    title: "Sweet, tangy, and fiery: Our 7 Devilled & Pepper Fry dishes",
    image: "/images/menu-devil.jpg",
    excerpt:
      "Chicken, Beef, Fish, Prawns, and Cuttle Fish wok-tossed in glossy chili glaze or crushed black pepper.",
    details: [
      "Our Devil menu pairs high-flame wok caramelization with crunchy bell peppers, thick red onion rings, and crispy curry leaves.",
      "Prefer dry earthy heat? Try our Pepper Fry Chicken or Pepper Fry Beef seared with freshly cracked black peppercorns.",
    ],
  },
  {
    id: "masala-parata",
    category: "Masala & Kurma",
    title: "Slow-simmered Chicken Palandi, Masala & flaky Ghee Parata",
    image: "/images/menu-masala.jpg",
    excerpt:
      "Nine rich pot curries made to tear into with golden Rs. 150 Ghee Parata.",
    details: [
      "From aromatic Chicken Palandi to creamy coconut-cashew Kurma and bold Fish or Beef Masala, our pot curries honour slow-simmered spice craft.",
      "Pair any bowl with hot pan-seared Ghee Parata for an unbeatable comfort meal.",
    ],
  },
  {
    id: "shower-pasta",
    category: "Fusion Comfort",
    title: "Why guests love our Creamy Chicken & Beef Shower Pasta",
    image: "/images/menu-pasta.jpg",
    excerpt:
      "Velvety melted cheese sauce poured generously over spiced grilled chicken or beef pasta.",
    details: [
      "Isnapulla Heritage blends Asian spice warmth with indulgent Western comfort in our Cream Cheese Pasta (Rs. 800), Chicken Shower Pasta (Rs. 980), and Beef Shower Pasta (Rs. 1,080).",
      "Also available in wok-tossed Chicken and Beef Macaroni!",
    ],
  },
  {
    id: "heritage-special-rice",
    category: "Chinese Fried Rice",
    title: "The all-in 2-person Heritage Special Fried Rice platter",
    image: "/images/hero-feast.jpg",
    excerpt:
      "Loaded with chicken, prawns, cuttlefish, fish, sausages, crab, bullseye egg & vegetable chopsuey.",
    details: [
      "At Rs. 2,950 for two, the Heritage Special Rice packs every favourite protein onto one feast alongside Nasigoreng, Thai Seafood Rice, and spicy Dragon Rice.",
    ],
  },
  {
    id: "mojitos-juices",
    category: "Drinks & Refreshers",
    title: "Royal Blue, Scarlet Red & Emerald Apple Craft Mojitos",
    image:
      "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=85&auto=format&fit=crop",
    excerpt:
      "Vibrant lime-mint mocktails and 100% fresh seasonal fruit juices pressed to order.",
    details: [
      "Cool down from fiery Devil platters with crushed-ice Virgin Mojitos, Royal Blue or Peach Mint refreshers, or freshly squeezed Avocado, Mango, Watermelon, and Lime-Mint juices.",
    ],
  },
  {
    id: "watalappam-lava",
    category: "Desserts & Shakes",
    title: "Sweet finales: Kithul Watalappam, Faluda & Chocolate Lava Cake",
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=85&auto=format&fit=crop",
    excerpt:
      "From traditional Sri Lankan cardamom jaggery custard to warm molten chocolate cake with ice cream.",
    details: [
      "End on a high note with Small (Rs. 250) or Large (Rs. 950) Kithul Watalappam, Rs. 390 Chocolate Lava Cake with Ice Cream, rose Faluda, or chilled 200ml Shake Bottles.",
    ],
  },
];

export default function PagesHighlights() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <main className="bg-[#F9F9F7] py-12 sm:py-24" data-node-id="0:476">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-[680px] mx-auto mb-10 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-display font-medium text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-[70px] leading-[1.08] text-[#2C2F24] mb-4 sm:mb-5"
          >
            Our Highlights &amp; Stories
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-[#414536] text-base sm:text-lg leading-7"
          >
            Explore the signature dishes, spice craft, and sharing platters that
            define Isnapulla Heritage — Taste of the Pot.
          </motion.p>
        </div>

        {/* MOBILE UI: Featured Card + Compact App Article Feed */}
        <div className="md:hidden space-y-3">
          {ARTICLES.slice(0, 1).map((art) => (
            <button
              type="button"
              key={`mob-feat-${art.id}`}
              onClick={() => setActiveArticle(art)}
              className="w-full text-left rounded-[20px] bg-white border border-[#DBDFD0] overflow-hidden shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="relative h-[200px] w-full overflow-hidden">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/92 text-[#AD343E] text-[11px] font-bold">
                  {art.category}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h2 className="font-bold text-lg leading-snug text-[#2C2F24]">
                  {art.title}
                </h2>
                <p className="text-xs text-[#737865] line-clamp-2">{art.excerpt}</p>
              </div>
            </button>
          ))}

          {ARTICLES.slice(1).map((art) => (
            <button
              type="button"
              key={`mob-${art.id}`}
              onClick={() => setActiveArticle(art)}
              className="w-full text-left flex items-center gap-3.5 p-2.5 rounded-[16px] bg-white border border-[#DBDFD0]/90 active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="relative w-20 h-20 rounded-[12px] overflow-hidden shrink-0">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold text-[#AD343E] mb-0.5">
                  {art.category}
                </div>
                <h2 className="font-bold text-sm leading-snug text-[#2C2F24] line-clamp-2">
                  {art.title}
                </h2>
              </div>
              <ChevronRight className="w-4 h-4 text-[#737865] shrink-0 mr-1" />
            </button>
          ))}
        </div>

        {/* DESKTOP & TABLET UI: 4-Column Blog/Highlights Cards Grid (Figma Node 0:484) */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {ARTICLES.map((art) => (
            <motion.button
              type="button"
              key={art.id}
              variants={fadeUpItemVariants}
              onClick={() => setActiveArticle(art)}
              className="text-left rounded-[12px] bg-white border border-[#F9F9F7] figma-card-shadow overflow-hidden flex flex-col group cursor-pointer hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="relative h-[200px] w-full overflow-hidden">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="text-sm font-medium text-[#AD343E]">
                    {art.category}
                  </div>
                  <h2 className="font-medium text-[20px] leading-[26px] text-[#2C2F24] group-hover:text-[#AD343E] transition-colors">
                    {art.title}
                  </h2>
                </div>
                <p className="text-sm text-[#737865] line-clamp-2">
                  {art.excerpt}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Article Detail Modal (Figma Blog Details 0:407 style) */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[85] flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 36, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 36, scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-white rounded-t-[24px] sm:rounded-[16px] overflow-hidden shadow-2xl max-h-[90dvh] overflow-y-auto pb-[env(safe-area-inset-bottom)]"
            >
              <div className="relative h-52 sm:h-96">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fill
                  sizes="800px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-[#2C2F24] hover:bg-[#AD343E] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-10 space-y-4 sm:space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD343E]">
                  {activeArticle.category}
                </div>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#2C2F24]">
                  {activeArticle.title}
                </h2>
                {activeArticle.details.map((para, i) => (
                  <p key={i} className="text-[#414536] text-base leading-7">
                    {para}
                  </p>
                ))}
                <div className="pt-3 sm:pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/menu"
                    onClick={() => setActiveArticle(null)}
                    className="btn-figma-primary px-6 sm:px-7 py-3.5 text-sm text-center flex-1 sm:flex-initial"
                  >
                    Order From Menu
                  </Link>
                  <Link
                    href="/book"
                    onClick={() => setActiveArticle(null)}
                    className="btn-figma-outline px-6 sm:px-7 py-3.5 text-sm text-center flex-1 sm:flex-initial"
                  >
                    Book A Table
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
