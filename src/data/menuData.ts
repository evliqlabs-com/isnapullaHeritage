export interface MenuVariant {
  label: string;
  price: number;
}

export type FigmaMenuGroup =
  | "sawan"
  | "rice-kottu"
  | "curries-devil"
  | "pasta-omelette"
  | "drinks"
  | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  group: FigmaMenuGroup;
  categoryLabel: string;
  badge?: string;
  price?: number;
  variants?: MenuVariant[];
  spicy?: boolean;
  popular?: boolean;
}

export const FIGMA_MENU_TABS: { id: "all" | FigmaMenuGroup; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sawan", label: "Heritage Sawan" },
  { id: "rice-kottu", label: "Rice & Kottu" },
  { id: "curries-devil", label: "Masala & Devil" },
  { id: "pasta-omelette", label: "Pasta & Omelette" },
  { id: "drinks", label: "Juices & Mojitos" },
  { id: "desserts", label: "Shakes & Desserts" },
];

const IMG = {
  sawan: "/images/menu-sawan.jpg",
  kottu: "/images/menu-kottu.jpg",
  devil: "/images/menu-devil.jpg",
  masala: "/images/menu-masala.jpg",
  pasta: "/images/menu-pasta.jpg",
  omelette: "/images/menu-omelette.jpg",
  feast: "/images/hero-feast.jpg",
  friedRice:
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=85&auto=format&fit=crop",
  chopsuey:
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=85&auto=format&fit=crop",
  seafoodRice:
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=85&auto=format&fit=crop",
  friedChicken:
    "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=85&auto=format&fit=crop",
  freshJuice:
    "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=800&q=85&auto=format&fit=crop",
  mojito:
    "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=85&auto=format&fit=crop",
  milkshake:
    "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85&auto=format&fit=crop",
  lavaCake:
    "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=85&auto=format&fit=crop",
  fruitDessert:
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=85&auto=format&fit=crop",
};

export const ALL_MENU_ITEMS: MenuItem[] = [
  // HERITAGE SAWAN
  {
    id: "sawan-dum-biriyani-chicken",
    name: "Dum Biriyani Chicken Sawan",
    description:
      "Served with Malay Pickle, Maldive Fish Sambal, Pineapple & Boiled Egg.",
    image: IMG.sawan,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    badge: "Signature",
    popular: true,
    variants: [
      { label: "4 Person", price: 4250 },
      { label: "6 Person", price: 6250 },
    ],
  },
  {
    id: "sawan-dum-biriyani-beef",
    name: "Dum Biriyani Beef Sawan",
    description:
      "Grand 6-person pot biriyani with Malay Pickle, Maldive Fish Sambal, Pineapple & Boiled Egg.",
    image: IMG.sawan,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    badge: "6 Person Feast",
    variants: [{ label: "6 Person", price: 7250 }],
  },
  {
    id: "sawan-nasigoreng-mix",
    name: "Nasi Goreng Mix Sawan",
    description:
      "Wok-seared Indonesian-style spiced rice platter loaded with mixed meats & seafood.",
    image: IMG.friedRice,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    popular: true,
    variants: [
      { label: "4 Person", price: 4000 },
      { label: "6 Person", price: 5600 },
    ],
  },
  {
    id: "sawan-nasigoreng-chicken",
    name: "Nasi Goreng Chicken Sawan",
    description:
      "Sharing platter of aromatic chicken Nasi Goreng prepared for family & group dining.",
    image: IMG.friedRice,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    variants: [
      { label: "4 Person", price: 3400 },
      { label: "6 Person", price: 5000 },
    ],
  },
  {
    id: "sawan-nasigoreng-beef",
    name: "Nasi Goreng Beef Sawan",
    description:
      "Rich wok-tossed beef Nasi Goreng sharing platter seasoned with signature spices.",
    image: IMG.friedRice,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    variants: [
      { label: "4 Person", price: 3700 },
      { label: "6 Person", price: 5300 },
    ],
  },
  {
    id: "sawan-chicken-fried-rice",
    name: "Chicken Fried Rice Sawan",
    description:
      "Generous Chinese-range chicken fried rice platter built for 4 or 6 guests.",
    image: IMG.chopsuey,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    variants: [
      { label: "4 Person", price: 2900 },
      { label: "6 Person", price: 4200 },
    ],
  },
  {
    id: "sawan-beef-fried-rice",
    name: "Beef Fried Rice Sawan",
    description:
      "Fragrant wok-fried rice with tender seasoned beef strips for 4 or 6 guests.",
    image: IMG.chopsuey,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    variants: [
      { label: "4 Person", price: 3200 },
      { label: "6 Person", price: 4500 },
    ],
  },
  {
    id: "sawan-mix-fried-rice",
    name: "Mix Fried Rice Sawan",
    description:
      "All-in sharing fried rice platter combining chicken, beef, seafood & egg.",
    image: IMG.seafoodRice,
    group: "sawan",
    categoryLabel: "Heritage Sawan",
    variants: [
      { label: "4 Person", price: 3500 },
      { label: "6 Person", price: 4800 },
    ],
  },

  // CHINESE FRIED RICE, SET MENU, CHOPSUEY, KOTTU & PARATA
  {
    id: "cfr-heritage-special",
    name: "Heritage Special Rice",
    description:
      "Chicken, Prawns, Cuttle Fish, Fish, Sausages, Crab, Bullseye & Vegetable Chopsuey (Serves 2).",
    image: IMG.feast,
    group: "rice-kottu",
    categoryLabel: "Chinese Range Fried Rice",
    badge: "Serves 2",
    popular: true,
    price: 2950,
  },
  {
    id: "cfr-nasigoreng",
    name: "Nasigoreng",
    description:
      "Fragrant wok-fried rice tossed in house chili-shrimp paste with sunny egg.",
    image: IMG.friedRice,
    group: "rice-kottu",
    categoryLabel: "Chinese Range Fried Rice",
    popular: true,
    variants: [
      { label: "Chicken", price: 980 },
      { label: "Beef", price: 1080 },
      { label: "Mix", price: 1180 },
    ],
  },
  {
    id: "cfr-thai-rice",
    name: "Thai Rice (Sea Food)",
    description:
      "Aromatic Thai-style seafood fried rice infused with lemongrass, basil & garlic.",
    image: IMG.seafoodRice,
    group: "rice-kottu",
    categoryLabel: "Chinese Range Fried Rice",
    price: 1280,
  },
  {
    id: "cfr-dragon-rice",
    name: "Dragon Rice",
    description:
      "Fiery wok-seared rice loaded with Chicken, Beef & Prawns in smoky chili oil.",
    image: IMG.friedRice,
    group: "rice-kottu",
    categoryLabel: "Chinese Range Fried Rice",
    spicy: true,
    price: 1230,
  },
  {
    id: "cfr-hot-garlic-prawns",
    name: "Hot Garlic Prawns Rice",
    description:
      "Juicy prawns tossed in roasted garlic chili butter over fluffy fried rice.",
    image: IMG.seafoodRice,
    group: "rice-kottu",
    categoryLabel: "Chinese Range Fried Rice",
    spicy: true,
    price: 1200,
  },
  {
    id: "set-menu",
    name: "Heritage Set Menu",
    description:
      "Complete meal with Fried Rice, Vegetable Chopsuey & Devilled Meat Piece.",
    image: IMG.feast,
    group: "rice-kottu",
    categoryLabel: "Set Menu",
    badge: "Value Combo",
    popular: true,
    variants: [
      { label: "Chicken", price: 1190 },
      { label: "Beef", price: 1290 },
    ],
  },
  {
    id: "chopsuey-rice",
    name: "Chopsuey Rice",
    description:
      "Steaming rice topped with glossy stir-fried garden vegetables & savoury glaze.",
    image: IMG.chopsuey,
    group: "rice-kottu",
    categoryLabel: "Chopsuey Rice",
    variants: [
      { label: "Vegetable", price: 800 },
      { label: "Chicken", price: 1090 },
      { label: "Beef", price: 1190 },
    ],
  },
  {
    id: "kottu-chicken",
    name: "Chicken Kottu",
    description:
      "Chopped rotti or string hoppers stir-fried on iron griddle with spiced chicken & gravy.",
    image: IMG.kottu,
    group: "rice-kottu",
    categoryLabel: "Kottu",
    popular: true,
    variants: [
      { label: "Regular", price: 780 },
      { label: "2 Person", price: 1080 },
    ],
  },
  {
    id: "kottu-beef",
    name: "Beef Kottu",
    description:
      "Griddle-chopped rotti or string hoppers tossed with tender spiced beef, egg & leeks.",
    image: IMG.kottu,
    group: "rice-kottu",
    categoryLabel: "Kottu",
    variants: [
      { label: "Regular", price: 880 },
      { label: "2 Person", price: 1180 },
    ],
  },
  {
    id: "kottu-mix",
    name: "Mix Kottu",
    description:
      "Loaded house Kottu combining chicken, beef, seafood, egg & curry gravy.",
    image: IMG.kottu,
    group: "rice-kottu",
    categoryLabel: "Kottu",
    popular: true,
    variants: [
      { label: "Regular", price: 980 },
      { label: "2 Person", price: 1280 },
    ],
  },
  {
    id: "kottu-seafood",
    name: "Sea Food Kottu",
    description:
      "Prawns, cuttlefish & fish tossed into sizzling chopped rotti with curry leaves.",
    image: IMG.kottu,
    group: "rice-kottu",
    categoryLabel: "Kottu",
    variants: [
      { label: "Regular", price: 1080 },
      { label: "2 Person", price: 1380 },
    ],
  },
  {
    id: "kottu-egg-veg",
    name: "Egg / Vegetable Kottu",
    description:
      "Light, flavour-packed chopped rotti or string hoppers with fresh vegetables or egg.",
    image: IMG.kottu,
    group: "rice-kottu",
    categoryLabel: "Kottu",
    variants: [
      { label: "Veg Regular", price: 600 },
      { label: "Veg (2P)", price: 730 },
      { label: "Egg Regular", price: 650 },
      { label: "Egg (2P)", price: 830 },
    ],
  },
  {
    id: "parata-ghee",
    name: "Ghee Parata",
    description:
      "Flaky, golden multi-layered flatbread pan-seared with aromatic pure ghee.",
    image: IMG.masala,
    group: "rice-kottu",
    categoryLabel: "Parata",
    price: 150,
  },

  // MASALA, KURMA, DEVIL & DEEP FRIED CHICKEN
  {
    id: "mk-chicken-palandi",
    name: "Chicken Palandi",
    description:
      "Slow-cooked pot chicken curry infused with roasted Sri Lankan spices & herbs.",
    image: IMG.masala,
    group: "curries-devil",
    categoryLabel: "Masala & Kurma",
    popular: true,
    price: 1100,
  },
  {
    id: "mk-masala-series",
    name: "Rich Masala Curry",
    description:
      "Thick, aromatic tomato-onion masala gravy simmered with your choice of protein.",
    image: IMG.masala,
    group: "curries-devil",
    categoryLabel: "Masala & Kurma",
    spicy: true,
    variants: [
      { label: "Chicken", price: 1100 },
      { label: "Beef", price: 1100 },
      { label: "Fish", price: 1100 },
      { label: "Mix Veg", price: 800 },
    ],
  },
  {
    id: "mk-kurma-series",
    name: "Creamy Heritage Kurma",
    description:
      "Velvety coconut-cashew white spice gravy gently simmered in the pot.",
    image: IMG.masala,
    group: "curries-devil",
    categoryLabel: "Masala & Kurma",
    variants: [
      { label: "Chicken", price: 1100 },
      { label: "Beef", price: 1100 },
      { label: "Fish", price: 1100 },
      { label: "Mix Veg", price: 800 },
    ],
  },
  {
    id: "devil-chicken-prawns",
    name: "Devilled Specialties",
    description:
      "Glossy sweet-heat red chili glaze tossed with thick onion rings, capsicum & curry leaves.",
    image: IMG.devil,
    group: "curries-devil",
    categoryLabel: "Devil",
    spicy: true,
    popular: true,
    variants: [
      { label: "Chicken", price: 1100 },
      { label: "Prawns", price: 1100 },
      { label: "Beef", price: 1100 },
      { label: "Fish", price: 1100 },
      { label: "Cuttle Fish", price: 1100 },
    ],
  },
  {
    id: "pepper-fry",
    name: "Black Pepper Fry",
    description:
      "Crushed black peppercorn, garlic & curry leaf dry-fry bursting with bold heat.",
    image: IMG.devil,
    group: "curries-devil",
    categoryLabel: "Devil",
    spicy: true,
    variants: [
      { label: "Pepper Chicken", price: 1100 },
      { label: "Pepper Beef", price: 1100 },
    ],
  },
  {
    id: "deep-fried-chicken",
    name: "Deep Fried Crispy Chicken",
    description:
      "Golden, shatteringly crisp spice-marinated fried chicken — whole bird or quarter cut.",
    image: IMG.friedChicken,
    group: "curries-devil",
    categoryLabel: "Deep Fried Chicken",
    popular: true,
    variants: [
      { label: "Full Bird", price: 2950 },
      { label: "Quarter Chest", price: 850 },
      { label: "Quarter Leg", price: 700 },
    ],
  },

  // PASTA, MACARONI & OMELETTE
  {
    id: "pasta-shower",
    name: "Cream & Shower Pasta",
    description:
      "Velvety cheese sauce enveloping al-dente pasta topped with herbs & grilled meat.",
    image: IMG.pasta,
    group: "pasta-omelette",
    categoryLabel: "Pasta",
    popular: true,
    variants: [
      { label: "Cream Cheese", price: 800 },
      { label: "Chicken Shower", price: 980 },
      { label: "Beef Shower", price: 1080 },
    ],
  },
  {
    id: "macaroni",
    name: "Spiced Heritage Macaroni",
    description:
      "Wok-tossed savoury macaroni in rich tomato-cheese masala sauce.",
    image: IMG.pasta,
    group: "pasta-omelette",
    categoryLabel: "Macaroni",
    variants: [
      { label: "Chicken", price: 830 },
      { label: "Beef", price: 930 },
    ],
  },
  {
    id: "omelettes",
    name: "Fluffy Pan Omelettes",
    description:
      "Farm-fresh eggs folded with melted cheese, green chilies, onions or spiced chicken.",
    image: IMG.omelette,
    group: "pasta-omelette",
    categoryLabel: "Omelette",
    variants: [
      { label: "Chicken & Cheese", price: 750 },
      { label: "Chicken", price: 700 },
      { label: "Cheese", price: 600 },
      { label: "Masala", price: 500 },
      { label: "Bulls Eye", price: 120 },
    ],
  },

  // JUICES, MOJITOS & BEVERAGES
  {
    id: "mojito-signature",
    name: "Signature Craft Mojitos",
    description:
      "Refreshing muddled lime & fresh mint mocktails over crushed ice.",
    image: IMG.mojito,
    group: "drinks",
    categoryLabel: "Mojito",
    popular: true,
    variants: [
      { label: "Royal Blue / Scarlet Red / Asthatic Black", price: 650 },
      { label: "Emerald Apple / Peach Mint", price: 680 },
      { label: "Classic Virgin", price: 500 },
    ],
  },
  {
    id: "fresh-juices-classic",
    name: "Fresh Tropical Juices",
    description:
      "100% freshly pressed seasonal island fruits chilled to order.",
    image: IMG.freshJuice,
    group: "drinks",
    categoryLabel: "Fresh Juice",
    variants: [
      { label: "Apple", price: 650 },
      { label: "Orange / Mango / Avocado / Pineapple", price: 500 },
      { label: "Papaya with Grapes", price: 500 },
      { label: "Papaya / Watermelon / Lime", price: 400 },
      { label: "Lime with Mint", price: 400 },
    ],
  },
  {
    id: "beverages-hot-cold",
    name: "Beverages & Cardamom Tea",
    description:
      "Chilled sodas with fresh lime or aromatic hot Nescafe & spiced Cardamom Tea.",
    image: IMG.mojito,
    group: "drinks",
    categoryLabel: "Beverages",
    variants: [
      { label: "Heritage Special Cola w/ Lime", price: 200 },
      { label: "Nescafe / Cardamom Tea", price: 140 },
      { label: "Kik Cola / Lemonade / EGB", price: 120 },
    ],
  },

  // SHAKES, DESSERTS & EXTRAS
  {
    id: "des-watalappam",
    name: "Kithul Watalappam",
    description:
      "Traditional steamed coconut-jaggery custard spiced with cardamom & roasted cashews.",
    image: IMG.fruitDessert,
    group: "desserts",
    categoryLabel: "Desserts",
    popular: true,
    variants: [
      { label: "Small", price: 250 },
      { label: "Large", price: 950 },
    ],
  },
  {
    id: "des-lava-cake",
    name: "Chocolate Lava Cake w/ Ice Cream",
    description:
      "Warm molten dark chocolate cake paired with a scoop of creamy vanilla ice cream.",
    image: IMG.lavaCake,
    group: "desserts",
    categoryLabel: "Desserts",
    popular: true,
    price: 390,
  },
  {
    id: "des-specials",
    name: "Heritage Desserts & Fruit Salad",
    description:
      "Chilled tropical fruit salad, signature sundaes & twin-scoop ice cream treats.",
    image: IMG.fruitDessert,
    group: "desserts",
    categoryLabel: "Desserts",
    variants: [
      { label: "Heritage Special Dessert", price: 750 },
      { label: "Fresh Fruit Salad", price: 650 },
      { label: "Heritage Special Ice Cream", price: 600 },
      { label: "Twin Treat Ice Cream", price: 300 },
    ],
  },
  {
    id: "shakes-faluda",
    name: "Thick Shakes, Lassi & Faluda",
    description:
      "Creamy spun milkshakes, probiotic yogurt lassis & rose-syrup Faluda.",
    image: IMG.milkshake,
    group: "desserts",
    categoryLabel: "Shakes",
    popular: true,
    variants: [
      { label: "Chocolate / Strawberry / Mango Shake", price: 700 },
      { label: "Vanilla Shake", price: 600 },
      { label: "Mango Lassi", price: 550 },
      { label: "Faluda", price: 500 },
      { label: "Sweet / Salt Lassi", price: 450 },
      { label: "Shakes Bottle (200ml)", price: 250 },
    ],
  },
  {
    id: "extras-addons",
    name: "Sides & Extras",
    description:
      "Customize your meal with extra proteins, dips, cheese, or vegetable chopsuey.",
    image: IMG.omelette,
    group: "desserts",
    categoryLabel: "Extras",
    variants: [
      { label: "Veg Chopsuey", price: 500 },
      { label: "Boiled Vegetable", price: 400 },
      { label: "Extra Meat / Seafood", price: 300 },
      { label: "Mayonnaise", price: 200 },
      { label: "Boiled Egg / Cheese", price: 120 },
      { label: "Chilli Paste / Egg", price: 100 },
      { label: "Ketchup", price: 20 },
    ],
  },
];
