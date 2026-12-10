"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  Copy,
  Search,
  UtensilsCrossed,
  Tag,
  Flame,
  ExternalLink,
  Upload,
  Check,
  X,
  RotateCcw,
  Eye,
  EyeOff,
  Sparkles,
  Briefcase,
  MapPin,
  Phone,
  Calendar,
  RefreshCw,
  AlertTriangle,
  Home,
} from "lucide-react";
import {
  FIGMA_MENU_TABS,
  FigmaMenuGroup,
  MenuItem,
  MenuVariant,
} from "@/data/menuData";
import { OfferPlacement, OfferPromo, OfferTheme } from "@/data/offersData";
import {
  EMPLOYMENT_TYPES,
  EmploymentType,
  VACANCY_DEPARTMENTS,
  VacancyAd,
} from "@/data/vacanciesData";
import { PersistResult, useCatalog } from "@/context/CatalogContext";
import SmartImage from "@/components/SmartImage";
import OfferBanner from "@/components/OfferBanner";

const IMAGE_PRESETS = [
  { label: "Heritage Sawan", url: "/images/menu-sawan.jpg" },
  { label: "Sizzling Kottu", url: "/images/menu-kottu.jpg" },
  { label: "Devilled Glaze", url: "/images/menu-devil.jpg" },
  { label: "Masala & Parata", url: "/images/menu-masala.jpg" },
  { label: "Shower Pasta", url: "/images/menu-pasta.jpg" },
  { label: "Omelette Plate", url: "/images/menu-omelette.jpg" },
  { label: "Grand Feast", url: "/images/hero-feast.jpg" },
  { label: "Catering Spread", url: "/images/events/catering.jpg" },
  {
    label: "Craft Mojito",
    url: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=85&auto=format&fit=crop",
  },
];

const PLACEMENT_LABELS: Record<OfferPlacement, string> = {
  all: "Menu Top + Every 4 Rows + Offers Page",
  "menu-top": "Menu Top Banner + Offers Page",
  "menu-inline": "Every 4 Menu Rows + Offers Page",
  "offers-only": "Offers & Promos Page Only",
};

const GROUP_DEFAULT_LABELS: Record<FigmaMenuGroup, string> = {
  sawan: "Heritage Sawan",
  "rice-kottu": "Rice & Kottu",
  "curries-devil": "Masala & Devil",
  "pasta-omelette": "Pasta & Omelette",
  drinks: "Juices & Mojitos",
  desserts: "Shakes & Desserts",
};

const emptyProductDraft = (): {
  id: string;
  name: string;
  description: string;
  image: string;
  group: FigmaMenuGroup;
  categoryLabel: string;
  badge: string;
  pricingMode: "single" | "variants";
  price: string;
  variants: { label: string; price: string }[];
  spicy: boolean;
  popular: boolean;
} => ({
  id: "",
  name: "",
  description: "",
  image: "/images/menu-sawan.jpg",
  group: "sawan",
  categoryLabel: "Heritage Sawan",
  badge: "",
  pricingMode: "single",
  price: "1500",
  variants: [
    { label: "Regular", price: "950" },
    { label: "2 Person", price: "1450" },
  ],
  spicy: false,
  popular: false,
});

const emptyOfferDraft = (): OfferPromo => ({
  id: "",
  title: "",
  subtitle: "",
  badge: "LIMITED OFFER",
  discountText: "Special Bundle",
  code: "",
  validUntil: "Daily • Dine-In & Takeaway",
  placement: "all",
  targetTab: "all",
  ctaLabel: "Explore Offer",
  image: "/images/menu-sawan.jpg",
  accentTheme: "espresso",
  active: true,
});

const emptyVacancyDraft = (): {
  id: string;
  title: string;
  department: string;
  employmentType: EmploymentType;
  location: string;
  salaryRange: string;
  shiftSchedule: string;
  description: string;
  requirementsText: string;
  image: string;
  closingDate: string;
  applyPhone: string;
  active: boolean;
} => ({
  id: "",
  title: "",
  department: VACANCY_DEPARTMENTS[0],
  employmentType: "Full-Time",
  location: "Dharga Town",
  salaryRange: "",
  shiftSchedule: "",
  description: "",
  requirementsText: "",
  image: "",
  closingDate: "",
  applyPhone: "+94 77 726 2090",
  active: true,
});

async function compressImageIfLarge(file: File): Promise<File> {
  if (file.size <= 1.8 * 1024 * 1024 || !file.type.startsWith("image/")) {
    return file;
  }
  return new Promise((resolve) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxDim = 1600;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(
              new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
                type: "image/jpeg",
              })
            );
          } else {
            resolve(file);
          }
        },
        "image/jpeg",
        0.85
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export default function AdminPortalPage() {
  const {
    products,
    offers,
    vacancies,
    hydrated,
    saving,
    syncError,
    refreshCatalog,
    addProduct,
    updateProduct,
    deleteProduct,
    addOffer,
    updateOffer,
    deleteOffer,
    toggleOfferActive,
    addVacancy,
    updateVacancy,
    deleteVacancy,
    toggleVacancyActive,
    resetCatalog,
  } = useCatalog();

  const [refreshing, setRefreshing] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "products" | "offers" | "vacancies"
  >("products");
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState<"all" | FigmaMenuGroup>("all");
  const [toast, setToast] = useState<string | null>(null);

  // Product modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productDraft, setProductDraft] = useState(emptyProductDraft);
  const [uploadingProductImg, setUploadingProductImg] = useState(false);

  // Offer modal state
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [editingOfferId, setEditingOfferId] = useState<string | null>(null);
  const [offerDraft, setOfferDraft] = useState<OfferPromo>(emptyOfferDraft);
  const [uploadingOfferImg, setUploadingOfferImg] = useState(false);

  // Vacancy modal state
  const [vacancyModalOpen, setVacancyModalOpen] = useState(false);
  const [editingVacancyId, setEditingVacancyId] = useState<string | null>(null);
  const [vacancyDraft, setVacancyDraft] = useState(emptyVacancyDraft);
  const [uploadingVacancyImg, setUploadingVacancyImg] = useState(false);

  // Confirm delete / reset state
  const [confirmDelete, setConfirmDelete] = useState<{
    kind: "product" | "offer" | "vacancy" | "reset";
    id?: string;
    label: string;
  } | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const notifyPersist = (res: PersistResult, successMessage: string) => {
    if (!res.ok) {
      showToast(res.error || "Sync error: saved locally only. Retry Sync!");
    } else if (!res.persistedToDisk) {
      showToast(`${successMessage} (server memory only)`);
    } else {
      showToast(successMessage);
    }
  };

  const handleManualSync = async () => {
    setRefreshing(true);
    await refreshCatalog();
    setRefreshing(false);
    showToast("Synced latest data across desktop & mobile");
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (groupFilter !== "all" && p.group !== groupFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [products, groupFilter, search]);

  const activeOfferCount = useMemo(
    () => offers.filter((o) => o.active).length,
    [offers]
  );

  const activeVacancyCount = useMemo(
    () => vacancies.filter((v) => v.active).length,
    [vacancies]
  );

  const spicyCount = useMemo(
    () => products.filter((p) => p.spicy).length,
    [products]
  );

  const uploadImage = async (
    file: File,
    onUrl: (url: string) => void,
    setLoading: (b: boolean) => void
  ) => {
    setLoading(true);
    try {
      const preparedFile = await compressImageIfLarge(file);
      const fd = new FormData();
      fd.append("file", preparedFile);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const data = (await res.json()) as { url?: string };
        if (data.url) {
          onUrl(data.url);
          showToast("Image uploaded & synced");
          return;
        }
      }
      // Small-file browser fallback only so we never blow localStorage 5MB quota
      if (preparedFile.size <= 450 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            onUrl(reader.result);
            showToast("Image attached");
          }
        };
        reader.readAsDataURL(preparedFile);
      } else {
        showToast("Upload failed — please use an image under 10MB or a URL");
      }
    } catch {
      showToast("Could not upload image");
    } finally {
      setLoading(false);
    }
  };

  const openAddProduct = () => {
    setEditingProductId(null);
    setProductDraft(emptyProductDraft());
    setProductModalOpen(true);
  };

  const openEditProduct = (item: MenuItem) => {
    setEditingProductId(item.id);
    const hasVariants = Boolean(item.variants && item.variants.length > 0);
    setProductDraft({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.image,
      group: item.group,
      categoryLabel: item.categoryLabel,
      badge: item.badge || "",
      pricingMode: hasVariants ? "variants" : "single",
      price: String(item.price ?? 1000),
      variants: hasVariants
        ? item.variants!.map((v) => ({ label: v.label, price: String(v.price) }))
        : [
            { label: "Regular", price: "950" },
            { label: "2 Person", price: "1450" },
          ],
      spicy: Boolean(item.spicy),
      popular: Boolean(item.popular),
    });
    setProductModalOpen(true);
  };

  const handleDuplicateProduct = async (item: MenuItem) => {
    const clone: MenuItem = {
      ...item,
      id: `${item.id}-copy-${Date.now().toString().slice(-4)}`,
      name: `${item.name} (Copy)`,
    };
    const res = await addProduct(clone);
    notifyPersist(res, `Duplicated "${item.name}"`);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productDraft.name.trim()) return;

    const cleanVariants: MenuVariant[] | undefined =
      productDraft.pricingMode === "variants"
        ? productDraft.variants
            .map((v) => ({
              label: v.label.trim() || "Regular",
              price: Math.max(0, Number(v.price) || 0),
            }))
            .filter((v) => v.price > 0)
        : undefined;

    const singlePrice =
      productDraft.pricingMode === "single"
        ? Math.max(0, Number(productDraft.price) || 0)
        : undefined;

    const slug = productDraft.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const payload: MenuItem = {
      id: editingProductId || `${slug || "dish"}-${Date.now().toString().slice(-5)}`,
      name: productDraft.name.trim(),
      description:
        productDraft.description.trim() ||
        "Prepared pot-fresh to order at Isnapulla Heritage.",
      image: productDraft.image.trim() || "/images/menu-sawan.jpg",
      group: productDraft.group,
      categoryLabel:
        productDraft.categoryLabel.trim() ||
        GROUP_DEFAULT_LABELS[productDraft.group],
      badge: productDraft.badge.trim() || undefined,
      price: singlePrice,
      variants:
        cleanVariants && cleanVariants.length > 0 ? cleanVariants : undefined,
      spicy: productDraft.spicy || undefined,
      popular: productDraft.popular || undefined,
    };

    if (!payload.variants && payload.price === undefined) {
      payload.price = 1000;
    }

    if (editingProductId) {
      const res = await updateProduct(editingProductId, payload);
      notifyPersist(res, `Updated "${payload.name}"`);
    } else {
      const res = await addProduct(payload);
      notifyPersist(res, `Added "${payload.name}" to menu`);
    }

    setProductModalOpen(false);
  };

  const openAddOffer = () => {
    setEditingOfferId(null);
    setOfferDraft(emptyOfferDraft());
    setOfferModalOpen(true);
  };

  const openEditOffer = (offer: OfferPromo) => {
    setEditingOfferId(offer.id);
    setOfferDraft({ ...offer });
    setOfferModalOpen(true);
  };

  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerDraft.title.trim()) return;

    const slug = offerDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const payload: OfferPromo = {
      ...offerDraft,
      id: editingOfferId || `offer-${slug || "promo"}-${Date.now().toString().slice(-4)}`,
      title: offerDraft.title.trim(),
      subtitle: offerDraft.subtitle.trim() || "Special offer at Isnapulla Heritage.",
      badge: offerDraft.badge.trim().toUpperCase() || "SPECIAL OFFER",
      discountText: offerDraft.discountText.trim() || offerDraft.badge.trim() || "Promo Deal",
      code: offerDraft.code?.trim().toUpperCase() || undefined,
      validUntil: offerDraft.validUntil.trim() || "Limited Time",
      ctaLabel: offerDraft.ctaLabel.trim() || "Explore Offer",
      image: offerDraft.image.trim() || "/images/menu-sawan.jpg",
    };

    if (editingOfferId) {
      const res = await updateOffer(editingOfferId, payload);
      notifyPersist(res, `Updated offer "${payload.title}"`);
    } else {
      const res = await addOffer(payload);
      notifyPersist(res, `Created offer "${payload.title}"`);
    }
    setOfferModalOpen(false);
  };

  const openAddVacancy = () => {
    setEditingVacancyId(null);
    setVacancyDraft(emptyVacancyDraft());
    setVacancyModalOpen(true);
  };

  const openEditVacancy = (vacancy: VacancyAd) => {
    setEditingVacancyId(vacancy.id);
    setVacancyDraft({
      id: vacancy.id,
      title: vacancy.title,
      department: vacancy.department,
      employmentType: vacancy.employmentType,
      location: vacancy.location,
      salaryRange: vacancy.salaryRange || "",
      shiftSchedule: vacancy.shiftSchedule || "",
      description: vacancy.description,
      requirementsText: vacancy.requirements.join("\n"),
      image: vacancy.image || "",
      closingDate: vacancy.closingDate || "",
      applyPhone: vacancy.applyPhone || "+94 77 726 2090",
      active: vacancy.active,
    });
    setVacancyModalOpen(true);
  };

  const handleDuplicateVacancy = async (vacancy: VacancyAd) => {
    const clone: VacancyAd = {
      ...vacancy,
      id: `vacancy-copy-${Date.now().toString().slice(-4)}`,
      title: `${vacancy.title} (Copy)`,
      createdAt: new Date().toISOString(),
    };
    const res = await addVacancy(clone);
    notifyPersist(res, `Duplicated vacancy "${vacancy.title}"`);
  };

  const handleSaveVacancy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vacancyDraft.title.trim()) {
      showToast("Please enter a Job Position Title");
      return;
    }

    const slug = vacancyDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const existing = editingVacancyId
      ? vacancies.find((v) => v.id === editingVacancyId)
      : undefined;

    const parsedRequirements = vacancyDraft.requirementsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const payload: VacancyAd = {
      id:
        editingVacancyId ||
        `vacancy-${slug || "role"}-${Date.now().toString().slice(-4)}`,
      title: vacancyDraft.title.trim(),
      department: vacancyDraft.department.trim() || VACANCY_DEPARTMENTS[0],
      employmentType: vacancyDraft.employmentType,
      location: vacancyDraft.location.trim() || "Dharga Town",
      salaryRange: vacancyDraft.salaryRange.trim() || undefined,
      shiftSchedule: vacancyDraft.shiftSchedule.trim() || undefined,
      description:
        vacancyDraft.description.trim() ||
        "Join the hospitality team at Isnapulla Heritage Family Restaurant.",
      requirements: parsedRequirements,
      image: vacancyDraft.image.trim() || undefined,
      closingDate: vacancyDraft.closingDate.trim() || undefined,
      applyPhone: vacancyDraft.applyPhone.trim() || "+94 77 726 2090",
      active: vacancyDraft.active,
      createdAt: existing?.createdAt || new Date().toISOString(),
    };

    if (editingVacancyId) {
      const res = await updateVacancy(editingVacancyId, payload);
      notifyPersist(res, `Updated vacancy "${payload.title}"`);
    } else {
      const res = await addVacancy(payload);
      notifyPersist(
        res,
        payload.active
          ? `Published "${payload.title}" live to Desktop & Mobile`
          : `Saved vacancy draft "${payload.title}"`
      );
    }
    setVacancyModalOpen(false);
  };

  const formatPriceSummary = (item: MenuItem) => {
    if (item.variants && item.variants.length > 0) {
      const min = Math.min(...item.variants.map((v) => v.price));
      return `From Rs. ${min.toLocaleString()} (${item.variants.length} sizes)`;
    }
    return `Rs. ${(item.price ?? 0).toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#1A1612]">
      {/* Dedicated Top Admin Bar (hidden from public site chrome) */}
      <header className="sticky top-0 z-40 bg-[#17120E] text-[#f6efe3] border-b border-[#362C23] shadow-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
              <SmartImage
                src="/logo.png"
                alt="Isnapulla Heritage"
                fill
                sizes="36px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display font-semibold text-base sm:text-lg leading-tight truncate">
                Isnapulla Heritage Admin
              </div>
              <div className="font-ui text-[10px] tracking-[0.18em] uppercase text-[#dfc085] truncate">
                {saving
                  ? "Saving & syncing..."
                  : !hydrated
                  ? "Connecting backend..."
                  : syncError
                  ? "Sync attention needed"
                  : "Synced · Desktop & Mobile"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleManualSync}
              disabled={refreshing || saving}
              title="Refresh from shared backend"
              className="h-9 px-2.5 sm:px-3 rounded-full border border-white/15 bg-white/8 hover:bg-white/15 text-xs font-ui font-medium text-[#d8ccb8] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  refreshing || saving ? "animate-spin text-[#dfc085]" : ""
                }`}
              />
              <span className="hidden md:inline">Sync</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setConfirmDelete({
                  kind: "reset",
                  label:
                    "Restore default menu dishes, default promo offers, and clear posted vacancies?",
                })
              }
              title="Restore default catalog"
              className="h-9 px-2.5 sm:px-3 rounded-full border border-white/15 bg-white/8 hover:bg-white/15 text-xs font-ui font-medium text-[#d8ccb8] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="h-9 px-2.5 sm:px-3 rounded-full border border-white/15 bg-white/8 hover:bg-white/15 text-xs font-ui font-medium text-[#f6efe3] inline-flex items-center gap-1.5"
              title="Open Homepage"
            >
              <Home className="w-3.5 h-3.5 text-[#dfc085]" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link
              href="/menu"
              target="_blank"
              className="h-9 px-3 sm:px-3.5 rounded-full bg-[#e4c287] hover:bg-[#ecd09c] text-[#17120E] text-xs font-ui font-bold inline-flex items-center gap-1.5"
            >
              <span className="hidden min-[420px]:inline">Live Menu</span>
              <span className="min-[420px]:hidden">Menu</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {syncError && (
          <div className="rounded-[16px] bg-rose-50 border border-rose-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-900">
            <span className="inline-flex items-center gap-2 font-ui font-semibold">
              <AlertTriangle className="w-4 h-4 text-[#AD343E] shrink-0" />
              Backend sync issue: {syncError}
            </span>
            <button
              type="button"
              onClick={handleManualSync}
              className="px-3.5 py-1.5 rounded-full bg-[#AD343E] text-white font-ui font-bold cursor-pointer"
            >
              Retry Sync
            </button>
          </div>
        )}
        {/* Toast notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="fixed top-20 right-4 sm:right-6 z-50 rounded-full bg-[#19140F] text-[#f6efe3] border border-[#dfc085]/50 px-4 py-2.5 text-xs font-ui font-semibold shadow-xl flex items-center gap-2"
            >
              <Check className="w-4 h-4 text-emerald-400" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              label: "Total Products",
              value: products.length,
              icon: UtensilsCrossed,
              accent: "text-[#AD343E]",
            },
            {
              label: "Active Offers",
              value: `${activeOfferCount} / ${offers.length}`,
              icon: Tag,
              accent: "text-[#8A5A2B]",
            },
            {
              label: "Live Vacancies",
              value: `${activeVacancyCount} / ${vacancies.length}`,
              icon: Briefcase,
              accent: "text-[#2C2F24]",
            },
            {
              label: "Spicy Dishes",
              value: spicyCount,
              icon: Flame,
              accent: "text-[#AD343E]",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-[18px] bg-white border border-[#E5DAC8] p-4 sm:p-5 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-ui font-medium text-[#7B6E60]">
                    {stat.label}
                  </div>
                  <div className="font-display font-semibold text-2xl sm:text-3xl text-[#1A1612] mt-0.5 tabular-nums">
                    {stat.value}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#F7F1E8] flex items-center justify-center shrink-0">
                  <Icon className={`w-5 h-5 ${stat.accent}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mode Switcher Tabs + Primary Add Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-[20px] border border-[#E5DAC8] p-3 sm:p-4">
          <div className="grid grid-cols-3 sm:inline-flex gap-1 sm:gap-1.5 bg-[#F6F4EF] p-1 rounded-full">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-2.5 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-sm font-ui font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeTab === "products"
                  ? "bg-[#19140F] text-white shadow-xs"
                  : "text-[#574D42] hover:text-[#1A1612]"
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Products ({products.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("offers")}
              className={`px-2.5 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-sm font-ui font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeTab === "offers"
                  ? "bg-[#19140F] text-white shadow-xs"
                  : "text-[#574D42] hover:text-[#1A1612]"
              }`}
            >
              <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden truncate">Offers ({offers.length})</span>
              <span className="hidden sm:inline">
                Offers &amp; Promos ({offers.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vacancies")}
              className={`px-2.5 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-sm font-ui font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeTab === "vacancies"
                  ? "bg-[#19140F] text-white shadow-xs"
                  : "text-[#574D42] hover:text-[#1A1612]"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">Vacancies ({vacancies.length})</span>
            </button>
          </div>

          {activeTab === "products" ? (
            <button
              type="button"
              onClick={openAddProduct}
              className="btn-figma-primary px-6 py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Product
            </button>
          ) : activeTab === "offers" ? (
            <button
              type="button"
              onClick={openAddOffer}
              className="btn-figma-primary px-6 py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Offer / Promo
            </button>
          ) : (
            <button
              type="button"
              onClick={openAddVacancy}
              className="btn-figma-primary px-6 py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Post New Vacancy
            </button>
          )}
        </div>

        {/* ==================== PRODUCTS PANEL ==================== */}
        {activeTab === "products" && (
          <div className="space-y-4">
            {/* Search & Category Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#7B6E60] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products by name, ingredient, or category..."
                  className="w-full h-11 rounded-full bg-white border border-[#E5DAC8] focus:border-[#AD343E] pl-11 pr-9 text-sm text-[#1A1612] focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7B6E60] hover:text-[#1A1612]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {FIGMA_MENU_TABS.map((tab) => {
                  const active = groupFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setGroupFilter(tab.id)}
                      className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-ui font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#AD343E] text-white"
                          : "bg-white border border-[#E5DAC8] text-[#414536] hover:border-[#1A1612]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product List */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-[20px] bg-white border border-[#E5DAC8] p-12 text-center">
                <p className="font-display font-semibold text-xl text-[#1A1612] mb-1">
                  No matching products
                </p>
                <p className="text-sm text-[#7B6E60]">
                  Clear your search filter or add a new menu dish.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
                {filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[18px] bg-white border border-[#E5DAC8] p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 hover:border-[#AD343E]/60 transition-colors"
                  >
                    <div className="flex gap-3.5 items-start">
                      <div className="relative w-20 h-20 rounded-[12px] overflow-hidden bg-[#F7F1E8] shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-1.5">
                          <h3 className="font-ui font-bold text-[15px] text-[#1A1612] leading-snug">
                            {item.name}
                          </h3>
                          {item.spicy && (
                            <Flame className="w-3.5 h-3.5 text-[#AD343E] fill-current shrink-0 mt-0.5" />
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-[#F7F1E8] text-[#6B5F52] text-[10px] font-ui font-semibold">
                            {item.categoryLabel}
                          </span>
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-[#AD343E]/10 text-[#AD343E] text-[10px] font-ui font-bold">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div className="font-ui tabular-nums font-bold text-sm text-[#AD343E]">
                          {formatPriceSummary(item)}
                        </div>

                        <p className="text-xs text-[#6B5F52] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#EFE7DB]">
                      <button
                        type="button"
                        onClick={() => openEditProduct(item)}
                        className="flex-1 py-2 px-3 rounded-full bg-[#F7F1E8] hover:bg-[#19140F] hover:text-white text-[#1A1612] text-xs font-ui font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDuplicateProduct(item)}
                        aria-label={`Duplicate ${item.name}`}
                        title="Duplicate"
                        className="w-9 h-8 rounded-full border border-[#E5DAC8] hover:border-[#1A1612] text-[#574D42] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            kind: "product",
                            id: item.id,
                            label: `Delete "${item.name}" from the restaurant menu?`,
                          })
                        }
                        aria-label={`Delete ${item.name}`}
                        title="Delete"
                        className="w-9 h-8 rounded-full border border-[#E5DAC8] hover:border-[#AD343E] hover:bg-[#AD343E] hover:text-white text-[#AD343E] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== OFFERS & PROMOS PANEL ==================== */}
        {activeTab === "offers" && (
          <div className="space-y-4">
            <div className="rounded-[16px] bg-[#FAF2E4] border border-[#E4D3B6] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#574D42]">
              <span>
                Active offers automatically appear on{" "}
                <strong className="text-[#1A1612]">/offers</strong> and as inline
                promo banners at the{" "}
                <strong className="text-[#1A1612]">
                  top &amp; every 4 rows of /menu
                </strong>{" "}
                (mobile &amp; desktop).
              </span>
              <Link
                href="/offers"
                target="_blank"
                className="font-ui font-bold text-[#AD343E] hover:underline inline-flex items-center gap-1"
              >
                Preview Offers Page
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {offers.length === 0 ? (
              <div className="rounded-[20px] bg-white border border-[#E5DAC8] p-12 text-center">
                <p className="font-display font-semibold text-xl text-[#1A1612] mb-2">
                  No offers or promos yet
                </p>
                <p className="text-sm text-[#7B6E60] mb-5">
                  Create your first promo banner for /offers and /menu rows.
                </p>
                <button
                  type="button"
                  onClick={openAddOffer}
                  className="btn-figma-primary px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Create Offer
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className={`rounded-[20px] bg-white border p-4 sm:p-5 space-y-4 transition-opacity ${
                      offer.active
                        ? "border-[#E5DAC8]"
                        : "border-dashed border-[#D6CBB8] opacity-70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-16 h-16 rounded-[12px] overflow-hidden shrink-0 bg-[#F7F1E8]">
                          <SmartImage
                            src={offer.image}
                            alt={offer.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#AD343E] text-white text-[10px] font-ui font-bold uppercase">
                              {offer.badge}
                            </span>
                            {offer.code && (
                              <span className="px-2 py-0.5 rounded-full bg-[#F7F1E8] border border-[#E5DAC8] text-[10px] font-ui font-bold text-[#1A1612]">
                                {offer.code}
                              </span>
                            )}
                          </div>
                          <h3 className="font-display font-semibold text-lg text-[#1A1612] leading-snug">
                            {offer.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={async () => {
                          const res = await toggleOfferActive(offer.id);
                          notifyPersist(
                            res,
                            offer.active
                              ? `Paused "${offer.title}"`
                              : `Activated "${offer.title}"`
                          );
                        }}
                        className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          offer.active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-[#F6F4EF] text-[#7B6E60] border border-[#E5DAC8]"
                        }`}
                      >
                        {offer.active ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Active
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            Paused
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm text-[#574D42] leading-relaxed">
                      {offer.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7B6E60] bg-[#FAF7F2] rounded-xl px-3.5 py-2.5">
                      <span>
                        Placement:{" "}
                        <strong className="text-[#1A1612]">
                          {PLACEMENT_LABELS[offer.placement]}
                        </strong>
                      </span>
                      <span>{offer.validUntil}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openEditOffer(offer)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#19140F] hover:bg-[#2C241B] text-white text-xs font-ui font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit Offer
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            kind: "offer",
                            id: offer.id,
                            label: `Delete offer "${offer.title}"?`,
                          })
                        }
                        className="py-2.5 px-4 rounded-full border border-[#E5DAC8] hover:border-[#AD343E] hover:bg-[#AD343E] hover:text-white text-[#AD343E] text-xs font-ui font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== VACANCIES PANEL ==================== */}
        {activeTab === "vacancies" && (
          <div className="space-y-4">
            <div className="rounded-[16px] bg-[#FAF2E4] border border-[#E4D3B6] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#574D42]">
              <span>
                Published active vacancies automatically appear on the{" "}
                <strong className="text-[#1A1612]">
                  Homepage directly above Testimonials
                </strong>{" "}
                (mobile &amp; desktop). When none are active, the section stays
                hidden.
              </span>
              <Link
                href="/#careers"
                target="_blank"
                className="font-ui font-bold text-[#AD343E] hover:underline inline-flex items-center gap-1"
              >
                Preview Homepage Careers
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {vacancies.length === 0 ? (
              <div className="rounded-[20px] bg-white border border-[#E5DAC8] p-12 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F7F1E8] flex items-center justify-center mx-auto mb-3">
                  <Briefcase className="w-6 h-6 text-[#AD343E]" />
                </div>
                <p className="font-display font-semibold text-xl text-[#1A1612] mb-2">
                  No job vacancies posted yet
                </p>
                <p className="text-sm text-[#7B6E60] max-w-md mx-auto mb-5">
                  Post open culinary, floor service, cashier, or delivery roles
                  here with an optional ad poster to display above Testimonials.
                </p>
                <button
                  type="button"
                  onClick={openAddVacancy}
                  className="btn-figma-primary px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Post First Vacancy
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {vacancies.map((vacancy) => (
                  <div
                    key={vacancy.id}
                    className={`rounded-[20px] bg-white border p-4 sm:p-5 space-y-4 transition-opacity ${
                      vacancy.active
                        ? "border-[#E5DAC8]"
                        : "border-dashed border-[#D6CBB8] opacity-70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-16 h-16 rounded-[12px] overflow-hidden shrink-0 bg-[#19140F] flex items-center justify-center">
                          {vacancy.image ? (
                            <SmartImage
                              src={vacancy.image}
                              alt={vacancy.title}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <Briefcase className="w-6 h-6 text-[#dfc085]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#AD343E] text-white text-[10px] font-ui font-bold uppercase">
                              {vacancy.employmentType}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F7F1E8] border border-[#E5DAC8] text-[10px] font-ui font-bold text-[#1A1612]">
                              {vacancy.department}
                            </span>
                          </div>
                          <h3 className="font-display font-semibold text-lg text-[#1A1612] leading-snug">
                            {vacancy.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={async () => {
                          const res = await toggleVacancyActive(vacancy.id);
                          notifyPersist(
                            res,
                            vacancy.active
                              ? `Hidden "${vacancy.title}"`
                              : `Published "${vacancy.title}" live`
                          );
                        }}
                        className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          vacancy.active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-[#F6F4EF] text-[#7B6E60] border border-[#E5DAC8]"
                        }`}
                      >
                        {vacancy.active ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Active
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            Hidden
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm text-[#574D42] leading-relaxed line-clamp-2">
                      {vacancy.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#7B6E60] bg-[#FAF7F2] rounded-xl px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#AD343E]" />
                        {vacancy.location}
                      </span>
                      {vacancy.salaryRange && (
                        <span className="font-semibold text-[#1A1612]">
                          {vacancy.salaryRange}
                        </span>
                      )}
                      {vacancy.closingDate && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#8A5A2B]" />
                          {vacancy.closingDate}
                        </span>
                      )}
                      {vacancy.requirements.length > 0 && (
                        <span>
                          {vacancy.requirements.length} requirement
                          {vacancy.requirements.length === 1 ? "" : "s"}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openEditVacancy(vacancy)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#19140F] hover:bg-[#2C241B] text-white text-xs font-ui font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateVacancy(vacancy)}
                        className="py-2.5 px-3.5 rounded-full border border-[#E5DAC8] hover:border-[#19140F] text-[#574D42] text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        title="Duplicate vacancy"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            kind: "vacancy",
                            id: vacancy.id,
                            label: `Delete vacancy advertisement "${vacancy.title}"?`,
                          })
                        }
                        className="py-2.5 px-4 rounded-full border border-[#E5DAC8] hover:border-[#AD343E] hover:bg-[#AD343E] hover:text-white text-[#AD343E] text-xs font-ui font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ==================== ADD / EDIT PRODUCT MODAL ==================== */}
      <AnimatePresence>
        {productModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProductModalOpen(false)}
            className="fixed inset-0 bg-[#19140F]/60 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-white rounded-t-[24px] sm:rounded-[20px] shadow-2xl p-5 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#EFE7DB] pb-3.5">
                <h2 className="font-display font-semibold text-2xl text-[#1A1612]">
                  {editingProductId ? "Edit Menu Product" : "Add New Menu Product"}
                </h2>
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-[#F7F1E8] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Dish Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={productDraft.name}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, name: e.target.value })
                      }
                      placeholder="e.g., Special Mutton Biriyani"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Menu Category *
                    </label>
                    <select
                      value={productDraft.group}
                      onChange={(e) => {
                        const grp = e.target.value as FigmaMenuGroup;
                        setProductDraft({
                          ...productDraft,
                          group: grp,
                          categoryLabel: GROUP_DEFAULT_LABELS[grp],
                        });
                      }}
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm bg-white focus:outline-none"
                    >
                      {FIGMA_MENU_TABS.filter((t) => t.id !== "all").map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Badge Label (optional)
                    </label>
                    <input
                      type="text"
                      value={productDraft.badge}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, badge: e.target.value })
                      }
                      placeholder="Most Popular, Best Value, New..."
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="flex items-end gap-2.5 pb-1">
                    <button
                      type="button"
                      onClick={() =>
                        setProductDraft({
                          ...productDraft,
                          spicy: !productDraft.spicy,
                        })
                      }
                      className={`flex-1 h-11 rounded-xl border text-xs font-ui font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        productDraft.spicy
                          ? "bg-[#AD343E] border-[#AD343E] text-white"
                          : "bg-[#FAF7F2] border-[#DFD3C0] text-[#574D42]"
                      }`}
                    >
                      <Flame className="w-4 h-4" />
                      Spicy Dish
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setProductDraft({
                          ...productDraft,
                          popular: !productDraft.popular,
                        })
                      }
                      className={`flex-1 h-11 rounded-xl border text-xs font-ui font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        productDraft.popular
                          ? "bg-[#19140F] border-[#19140F] text-[#dfc085]"
                          : "bg-[#FAF7F2] border-[#DFD3C0] text-[#574D42]"
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      Featured
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={productDraft.description}
                    onChange={(e) =>
                      setProductDraft({
                        ...productDraft,
                        description: e.target.value,
                      })
                    }
                    placeholder="Key ingredients, accompaniments, portion notes..."
                    className="w-full rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] p-3.5 text-sm focus:outline-none resize-none"
                  />
                </div>

                {/* Pricing Section */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#E5DAC8] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-ui font-bold uppercase tracking-wider text-[#574D42]">
                      Pricing Structure (Base in LKR)
                    </span>
                    <div className="inline-flex bg-white border border-[#DFD3C0] rounded-full p-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft({ ...productDraft, pricingMode: "single" })
                        }
                        className={`px-3 py-1 rounded-full font-bold cursor-pointer ${
                          productDraft.pricingMode === "single"
                            ? "bg-[#19140F] text-white"
                            : "text-[#574D42]"
                        }`}
                      >
                        Single Price
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft({
                            ...productDraft,
                            pricingMode: "variants",
                          })
                        }
                        className={`px-3 py-1 rounded-full font-bold cursor-pointer ${
                          productDraft.pricingMode === "variants"
                            ? "bg-[#19140F] text-white"
                            : "text-[#574D42]"
                        }`}
                      >
                        Sizes / Variants
                      </button>
                    </div>
                  </div>

                  {productDraft.pricingMode === "single" ? (
                    <div>
                      <input
                        type="number"
                        min={0}
                        required
                        value={productDraft.price}
                        onChange={(e) =>
                          setProductDraft({ ...productDraft, price: e.target.value })
                        }
                        placeholder="1500"
                        className="w-full h-11 rounded-xl bg-white border border-[#DFD3C0] px-3.5 text-sm font-bold text-[#AD343E] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {productDraft.variants.map((v, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={v.label}
                            onChange={(e) => {
                              const next = [...productDraft.variants];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setProductDraft({ ...productDraft, variants: next });
                            }}
                            placeholder="Size (e.g., 4 Person)"
                            className="flex-1 h-10 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs font-medium focus:outline-none"
                          />
                          <input
                            type="number"
                            min={0}
                            value={v.price}
                            onChange={(e) => {
                              const next = [...productDraft.variants];
                              next[idx] = { ...next[idx], price: e.target.value };
                              setProductDraft({ ...productDraft, variants: next });
                            }}
                            placeholder="Price (LKR)"
                            className="w-28 h-10 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs font-bold text-[#AD343E] focus:outline-none"
                          />
                          {productDraft.variants.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setProductDraft({
                                  ...productDraft,
                                  variants: productDraft.variants.filter(
                                    (_, i) => i !== idx
                                  ),
                                })
                              }
                              className="w-9 h-10 rounded-xl bg-white border border-[#DFD3C0] text-[#AD343E] inline-flex items-center justify-center cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft({
                            ...productDraft,
                            variants: [
                              ...productDraft.variants,
                              { label: "", price: "" },
                            ],
                          })
                        }
                        className="text-xs font-ui font-bold text-[#AD343E] hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add another size
                      </button>
                    </div>
                  )}
                </div>

                {/* Image Picker */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#E5DAC8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-ui font-bold uppercase tracking-wider text-[#574D42]">
                      Product Photo
                    </span>
                    <label className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFD3C0] hover:border-[#19140F] text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#AD343E]" />
                      {uploadingProductImg ? "Uploading..." : "Upload File"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            uploadImage(
                              file,
                              (url) =>
                                setProductDraft((prev) => ({
                                  ...prev,
                                  image: url,
                                })),
                              setUploadingProductImg
                            );
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#DFD3C0] shrink-0">
                      <SmartImage
                        src={productDraft.image || "/images/menu-sawan.jpg"}
                        alt="Preview"
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <input
                      type="text"
                      value={productDraft.image}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, image: e.target.value })
                      }
                      placeholder="Image URL or /images/..."
                      className="flex-1 h-11 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                    {IMAGE_PRESETS.map((p) => (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() =>
                          setProductDraft({ ...productDraft, image: p.url })
                        }
                        className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer ${
                          productDraft.image === p.url
                            ? "bg-[#19140F] text-white border-[#19140F]"
                            : "bg-white text-[#574D42] border-[#DFD3C0]"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setProductModalOpen(false)}
                    className="btn-figma-outline px-5 py-3 text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-figma-primary px-7 py-3 text-sm cursor-pointer"
                  >
                    {editingProductId ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== ADD / EDIT OFFER MODAL ==================== */}
      <AnimatePresence>
        {offerModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOfferModalOpen(false)}
            className="fixed inset-0 bg-[#19140F]/60 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-white rounded-t-[24px] sm:rounded-[20px] shadow-2xl p-5 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#EFE7DB] pb-3.5">
                <h2 className="font-display font-semibold text-2xl text-[#1A1612]">
                  {editingOfferId ? "Edit Offer / Promo" : "Create Offer / Promo"}
                </h2>
                <button
                  type="button"
                  onClick={() => setOfferModalOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-[#F7F1E8] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Live Menu Banner Preview */}
              <div>
                <div className="text-[11px] font-ui font-bold uppercase tracking-wider text-[#7B6E60] mb-1.5">
                  Live Menu Banner Preview
                </div>
                <OfferBanner
                  offer={{
                    ...offerDraft,
                    title: offerDraft.title || "Sample Feast Offer Headline",
                    subtitle:
                      offerDraft.subtitle ||
                      "Concise description shown cleanly across mobile & desktop menu rows.",
                    badge: offerDraft.badge || "SPECIAL OFFER",
                  }}
                />
              </div>

              <form onSubmit={handleSaveOffer} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Offer Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={offerDraft.title}
                      onChange={(e) =>
                        setOfferDraft({ ...offerDraft, title: e.target.value })
                      }
                      placeholder="e.g., Family Sawan Feast Bonus"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Badge Pill *
                    </label>
                    <input
                      type="text"
                      required
                      value={offerDraft.badge}
                      onChange={(e) =>
                        setOfferDraft({ ...offerDraft, badge: e.target.value })
                      }
                      placeholder="FREE EXTRAS, 20% OFF, SAVE Rs. 500"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                    Subtitle / Offer Details
                  </label>
                  <textarea
                    rows={2}
                    value={offerDraft.subtitle}
                    onChange={(e) =>
                      setOfferDraft({ ...offerDraft, subtitle: e.target.value })
                    }
                    placeholder="What guests receive when claiming this promo..."
                    className="w-full rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] p-3.5 text-sm focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Promo Code (optional)
                    </label>
                    <input
                      type="text"
                      value={offerDraft.code || ""}
                      onChange={(e) =>
                        setOfferDraft({ ...offerDraft, code: e.target.value })
                      }
                      placeholder="SAWAN6"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-sm uppercase focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Discount Highlight
                    </label>
                    <input
                      type="text"
                      value={offerDraft.discountText}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          discountText: e.target.value,
                        })
                      }
                      placeholder="Free 1.5L Drink"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Validity / Timing
                    </label>
                    <input
                      type="text"
                      value={offerDraft.validUntil}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          validUntil: e.target.value,
                        })
                      }
                      placeholder="Daily • Dine-In"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Where to Display
                    </label>
                    <select
                      value={offerDraft.placement}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          placement: e.target.value as OfferPlacement,
                        })
                      }
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3 text-xs bg-white focus:outline-none"
                    >
                      <option value="all">Top + Every 4 Rows + Offers</option>
                      <option value="menu-top">Menu Top + Offers</option>
                      <option value="menu-inline">Every 4 Rows + Offers</option>
                      <option value="offers-only">Offers Page Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Target Menu Category
                    </label>
                    <select
                      value={offerDraft.targetTab || "all"}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          targetTab: e.target.value as "all" | FigmaMenuGroup,
                        })
                      }
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3 text-xs bg-white focus:outline-none"
                    >
                      {FIGMA_MENU_TABS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Banner Theme
                    </label>
                    <select
                      value={offerDraft.accentTheme}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          accentTheme: e.target.value as OfferTheme,
                        })
                      }
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3 text-xs bg-white focus:outline-none"
                    >
                      <option value="espresso">Dark Espresso &amp; Gold</option>
                      <option value="amber">Warm Cream &amp; Crimson</option>
                      <option value="crimson">Soft Rose &amp; Heritage Red</option>
                    </select>
                  </div>
                </div>

                {/* Offer Photo */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#E5DAC8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-ui font-bold uppercase tracking-wider text-[#574D42]">
                      Offer Image
                    </span>
                    <label className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFD3C0] hover:border-[#19140F] text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#AD343E]" />
                      {uploadingOfferImg ? "Uploading..." : "Upload File"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            uploadImage(
                              file,
                              (url) =>
                                setOfferDraft((prev) => ({
                                  ...prev,
                                  image: url,
                                })),
                              setUploadingOfferImg
                            );
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={offerDraft.image}
                      onChange={(e) =>
                        setOfferDraft({ ...offerDraft, image: e.target.value })
                      }
                      placeholder="Image URL or /images/..."
                      className="flex-1 h-10 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs focus:outline-none"
                    />
                    <input
                      type="text"
                      value={offerDraft.ctaLabel}
                      onChange={(e) =>
                        setOfferDraft({
                          ...offerDraft,
                          ctaLabel: e.target.value,
                        })
                      }
                      placeholder="Button Text"
                      className="w-36 h-10 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setOfferModalOpen(false)}
                    className="btn-figma-outline px-5 py-3 text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-figma-primary px-7 py-3 text-sm cursor-pointer"
                  >
                    {editingOfferId ? "Save Offer" : "Publish Offer"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== ADD / EDIT VACANCY MODAL ==================== */}
      <AnimatePresence>
        {vacancyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVacancyModalOpen(false)}
            className="fixed inset-0 bg-[#19140F]/60 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-white rounded-t-[24px] sm:rounded-[20px] shadow-2xl p-5 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#EFE7DB] pb-3.5">
                <h2 className="font-display font-semibold text-2xl text-[#1A1612]">
                  {editingVacancyId
                    ? "Edit Job Vacancy"
                    : "Post Vacancy Advertisement"}
                </h2>
                <button
                  type="button"
                  onClick={() => setVacancyModalOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-[#F7F1E8] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveVacancy} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Job Position Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={vacancyDraft.title}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          title: e.target.value,
                        })
                      }
                      placeholder="e.g., Senior Wok & Kottu Chef"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] focus:border-[#AD343E] px-3.5 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Department *
                    </label>
                    <select
                      value={vacancyDraft.department}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          department: e.target.value,
                        })
                      }
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-sm bg-white focus:outline-none"
                    >
                      {VACANCY_DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Employment Type
                    </label>
                    <select
                      value={vacancyDraft.employmentType}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          employmentType: e.target.value as EmploymentType,
                        })
                      }
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3 text-xs bg-white focus:outline-none"
                    >
                      {EMPLOYMENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Branch Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={vacancyDraft.location}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          location: e.target.value,
                        })
                      }
                      placeholder="Dharga Town"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Salary / Package
                    </label>
                    <input
                      type="text"
                      value={vacancyDraft.salaryRange}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          salaryRange: e.target.value,
                        })
                      }
                      placeholder="Rs. 60,000 + Meals"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Shift / Hours
                    </label>
                    <input
                      type="text"
                      value={vacancyDraft.shiftSchedule}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          shiftSchedule: e.target.value,
                        })
                      }
                      placeholder="11:00 AM – 11:00 PM"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      Closing Date
                    </label>
                    <input
                      type="text"
                      value={vacancyDraft.closingDate}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          closingDate: e.target.value,
                        })
                      }
                      placeholder="Open until filled"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                      WhatsApp / HR Phone
                    </label>
                    <input
                      type="text"
                      value={vacancyDraft.applyPhone}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          applyPhone: e.target.value,
                        })
                      }
                      placeholder="+94 77 726 2090"
                      className="w-full h-11 rounded-xl border border-[#DFD3C0] px-3.5 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                    Role Overview / Advertisement Copy
                  </label>
                  <textarea
                    rows={2}
                    value={vacancyDraft.description}
                    onChange={(e) =>
                      setVacancyDraft({
                        ...vacancyDraft,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe responsibilities, team environment, meals/accommodation perks, or walk-in interview timings..."
                    className="w-full rounded-xl border border-[#DFD3C0] px-3.5 py-2.5 text-sm focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] mb-1.5">
                    Key Requirements (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={vacancyDraft.requirementsText}
                    onChange={(e) =>
                      setVacancyDraft({
                        ...vacancyDraft,
                        requirementsText: e.target.value,
                      })
                    }
                    placeholder={
                      "2+ years restaurant kitchen experience\nClean food-handling & Halal standards\nFriendly team attitude"
                    }
                    className="w-full rounded-xl border border-[#DFD3C0] px-3.5 py-2.5 text-sm focus:outline-none resize-y"
                  />
                </div>

                {/* Optional Vacancy Ad Poster / Banner Upload */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#E5DAC8] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-ui font-bold uppercase tracking-wider text-[#574D42] block">
                        Advertisement Poster / Photo (Optional)
                      </span>
                      <span className="text-[11px] text-[#7B6E60]">
                        Upload your hiring flyer image or leave empty for a
                        clean role card.
                      </span>
                    </div>
                    <label className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFD3C0] hover:border-[#19140F] text-xs font-ui font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5 text-[#AD343E]" />
                      {uploadingVacancyImg ? "Uploading..." : "Upload Poster"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            uploadImage(
                              file,
                              (url) =>
                                setVacancyDraft((prev) => ({
                                  ...prev,
                                  image: url,
                                })),
                              setUploadingVacancyImg
                            );
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {vacancyDraft.image && (
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#19140F] shrink-0 border border-[#DFD3C0]">
                        <SmartImage
                          src={vacancyDraft.image}
                          alt="Vacancy poster preview"
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <input
                      type="text"
                      value={vacancyDraft.image}
                      onChange={(e) =>
                        setVacancyDraft({
                          ...vacancyDraft,
                          image: e.target.value,
                        })
                      }
                      placeholder="Optional image URL or upload file..."
                      className="flex-1 h-10 rounded-xl bg-white border border-[#DFD3C0] px-3 text-xs focus:outline-none"
                    />
                    {vacancyDraft.image && (
                      <button
                        type="button"
                        onClick={() =>
                          setVacancyDraft({ ...vacancyDraft, image: "" })
                        }
                        className="px-3 h-10 rounded-xl border border-[#DFD3C0] hover:border-[#AD343E] text-xs font-ui font-semibold text-[#AD343E] bg-white cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Visibility toggle */}
                <div className="flex items-center justify-between rounded-xl bg-[#FAF7F2] border border-[#E5DAC8] px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-[#574D42]">
                    <Phone className="w-4 h-4 text-[#8A5A2B]" />
                    <span>
                      Display this vacancy live on the homepage above
                      Testimonials
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setVacancyDraft({
                        ...vacancyDraft,
                        active: !vacancyDraft.active,
                      })
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-ui font-bold cursor-pointer transition-colors ${
                      vacancyDraft.active
                        ? "bg-emerald-600 text-white"
                        : "bg-white border border-[#DFD3C0] text-[#7B6E60]"
                    }`}
                  >
                    {vacancyDraft.active ? "Active · Live" : "Hidden · Draft"}
                  </button>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setVacancyModalOpen(false)}
                    className="btn-figma-outline px-5 py-3 text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-figma-primary px-7 py-3 text-sm cursor-pointer"
                  >
                    {editingVacancyId ? "Save Vacancy" : "Publish Vacancy"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== CONFIRM DELETE / RESET DIALOG ==================== */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmDelete(null)}
            className="fixed inset-0 bg-[#19140F]/65 backdrop-blur-xs z-[60] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full bg-white rounded-[20px] p-6 shadow-2xl space-y-4"
            >
              <h3 className="font-display font-semibold text-xl text-[#1A1612]">
                Confirm Action
              </h3>
              <p className="text-sm text-[#574D42] leading-relaxed">
                {confirmDelete.label}
              </p>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(null)}
                  className="btn-figma-outline px-5 py-2.5 text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (confirmDelete.kind === "product" && confirmDelete.id) {
                      const res = await deleteProduct(confirmDelete.id);
                      notifyPersist(res, "Product removed");
                    } else if (
                      confirmDelete.kind === "offer" &&
                      confirmDelete.id
                    ) {
                      const res = await deleteOffer(confirmDelete.id);
                      notifyPersist(res, "Offer deleted");
                    } else if (
                      confirmDelete.kind === "vacancy" &&
                      confirmDelete.id
                    ) {
                      const res = await deleteVacancy(confirmDelete.id);
                      notifyPersist(res, "Vacancy removed");
                    } else if (confirmDelete.kind === "reset") {
                      const res = await resetCatalog();
                      notifyPersist(res, "Restored default catalog");
                    }
                    setConfirmDelete(null);
                  }}
                  className="btn-figma-primary px-5 py-2.5 text-xs cursor-pointer"
                >
                  Yes, Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
