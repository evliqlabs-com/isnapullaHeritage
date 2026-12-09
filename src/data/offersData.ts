import { FigmaMenuGroup } from "./menuData";

export type OfferPlacement = "all" | "menu-top" | "menu-inline" | "offers-only";
export type OfferTheme = "espresso" | "amber" | "crimson";

export interface OfferPromo {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  discountText: string;
  code?: string;
  validUntil: string;
  placement: OfferPlacement;
  targetTab?: "all" | FigmaMenuGroup;
  ctaLabel: string;
  image: string;
  accentTheme: OfferTheme;
  active: boolean;
}

export const DEFAULT_OFFERS: OfferPromo[] = [
  {
    id: "offer-sawan-bonus",
    title: "6-Person Heritage Sawan Feast Bonus",
    subtitle:
      "Complimentary 1.5L soft drink & extra Kithul Watalappam with every 6-person Dum Biriyani Sawan pre-order.",
    badge: "FREE EXTRAS",
    discountText: "Free 1.5L Drink + Dessert",
    code: "SAWAN6",
    validUntil: "Daily • Dine-In & Takeaway",
    placement: "all",
    targetTab: "sawan",
    ctaLabel: "Explore Sawans",
    image: "/images/menu-sawan.jpg",
    accentTheme: "espresso",
    active: true,
  },
  {
    id: "offer-mojito-budget-pack",
    title: "4-Glass Mojito & Fresh Juice Budget Pack",
    subtitle:
      "Share 4 freshly squeezed juices, milkshakes, or Royal Blue & Scarlet Red Mojitos at special table pricing.",
    badge: "FROM Rs. 1,500",
    discountText: "4 Glasses Bundle",
    code: "SIP4",
    validUntil: "Dine-In Special • All Day",
    placement: "all",
    targetTab: "drinks",
    ctaLabel: "See Drinks Pack",
    image:
      "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=85&auto=format&fit=crop",
    accentTheme: "amber",
    active: true,
  },
  {
    id: "offer-kottu-devil-combo",
    title: "Sizzling Kottu & Devilled Wok Pairing",
    subtitle:
      "Order any 2-person Kottu or Nasi Goreng alongside a Devilled Seafood plate and receive complimentary chilli paste.",
    badge: "CHEF'S COMBO",
    discountText: "Free Extra Gravy & Chilli",
    code: "WOKHOT",
    validUntil: "Evenings 5pm – 11pm",
    placement: "all",
    targetTab: "rice-kottu",
    ctaLabel: "Browse Rice & Kottu",
    image: "/images/menu-kottu.jpg",
    accentTheme: "crimson",
    active: true,
  },
  {
    id: "offer-catering-25",
    title: "25+ Guests Wedding & Event Catering Deal",
    subtitle:
      "Book full chafing buffets or family Sawan trays for celebrations and get complimentary chafing & service setup.",
    badge: "10% EVENT VALUE",
    discountText: "Complimentary Buffet Setup",
    code: "FEAST25",
    validUntil: "Advance Bookings • Dharga Town & Beyond",
    placement: "all",
    targetTab: "curries-devil",
    ctaLabel: "Plan Catering",
    image: "/images/events/catering.jpg",
    accentTheme: "espresso",
    active: true,
  },
];
