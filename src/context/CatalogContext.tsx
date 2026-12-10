"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ALL_MENU_ITEMS, MenuItem } from "@/data/menuData";
import { DEFAULT_OFFERS, OfferPromo } from "@/data/offersData";
import { DEFAULT_VACANCIES, VacancyAd } from "@/data/vacanciesData";

const STORAGE_KEY = "isnapulla_catalog_v1";

interface CatalogState {
  products: MenuItem[];
  offers: OfferPromo[];
  vacancies: VacancyAd[];
}

interface CatalogContextValue {
  products: MenuItem[];
  offers: OfferPromo[];
  vacancies: VacancyAd[];
  hydrated: boolean;
  saving: boolean;
  addProduct: (item: MenuItem) => Promise<void>;
  updateProduct: (id: string, updated: MenuItem) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addOffer: (offer: OfferPromo) => Promise<void>;
  updateOffer: (id: string, updated: OfferPromo) => Promise<void>;
  deleteOffer: (id: string) => Promise<void>;
  toggleOfferActive: (id: string) => Promise<void>;
  addVacancy: (vacancy: VacancyAd) => Promise<void>;
  updateVacancy: (id: string, updated: VacancyAd) => Promise<void>;
  deleteVacancy: (id: string) => Promise<void>;
  toggleVacancyActive: (id: string) => Promise<void>;
  resetCatalog: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

function readLocalCatalog(): CatalogState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CatalogState>;
    if (Array.isArray(parsed.products) && Array.isArray(parsed.offers)) {
      return {
        products: parsed.products,
        offers: parsed.offers,
        vacancies: Array.isArray(parsed.vacancies)
          ? parsed.vacancies
          : DEFAULT_VACANCIES,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeLocalCatalog(state: CatalogState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<MenuItem[]>(ALL_MENU_ITEMS);
  const [offers, setOffers] = useState<OfferPromo[]>(DEFAULT_OFFERS);
  const [vacancies, setVacancies] = useState<VacancyAd[]>(DEFAULT_VACANCIES);
  const [hydrated, setHydrated] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    async function load() {
      // Load from server store first, fallback to localStorage or defaults
      try {
        const res = await fetch("/api/catalog", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (res.ok && mounted) {
          const data = (await res.json()) as Partial<CatalogState> & {
            fromDisk?: boolean;
          };
          const local = readLocalCatalog();

          if (data.fromDisk) {
            const nextProducts = Array.isArray(data.products)
              ? data.products
              : ALL_MENU_ITEMS;
            const nextOffers = Array.isArray(data.offers)
              ? data.offers
              : DEFAULT_OFFERS;
            const nextVacancies = Array.isArray(data.vacancies)
              ? data.vacancies
              : DEFAULT_VACANCIES;
            setProducts(nextProducts);
            setOffers(nextOffers);
            setVacancies(nextVacancies);
            writeLocalCatalog({
              products: nextProducts,
              offers: nextOffers,
              vacancies: nextVacancies,
            });
          } else if (local) {
            setProducts(local.products);
            setOffers(local.offers);
            setVacancies(local.vacancies);
          } else {
            if (Array.isArray(data.products)) setProducts(data.products);
            if (Array.isArray(data.offers)) setOffers(data.offers);
            if (Array.isArray(data.vacancies)) setVacancies(data.vacancies);
          }
          setHydrated(true);
          return;
        }
      } catch {
        // Fallback to localStorage
      }

      if (mounted) {
        const local = readLocalCatalog();
        if (local) {
          setProducts(local.products);
          setOffers(local.offers);
          setVacancies(local.vacancies);
        }
        setHydrated(true);
      }
    }

    load();

    // Sync live changes across browser tabs (e.g. /admin -> /menu or /)
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Partial<CatalogState>;
          if (Array.isArray(parsed.products)) setProducts(parsed.products);
          if (Array.isArray(parsed.offers)) setOffers(parsed.offers);
          if (Array.isArray(parsed.vacancies)) setVacancies(parsed.vacancies);
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      mounted = false;
      controller.abort();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const persist = async (
    nextProducts: MenuItem[],
    nextOffers: OfferPromo[],
    nextVacancies: VacancyAd[]
  ) => {
    setProducts(nextProducts);
    setOffers(nextOffers);
    setVacancies(nextVacancies);
    writeLocalCatalog({
      products: nextProducts,
      offers: nextOffers,
      vacancies: nextVacancies,
    });
    setSaving(true);
    try {
      await fetch("/api/catalog", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: nextProducts,
          offers: nextOffers,
          vacancies: nextVacancies,
        }),
      });
    } catch {
      // LocalStorage already saved
    } finally {
      setSaving(false);
    }
  };

  const addProduct = async (item: MenuItem) => {
    await persist([item, ...products], offers, vacancies);
  };

  const updateProduct = async (id: string, updated: MenuItem) => {
    await persist(
      products.map((p) => (p.id === id ? updated : p)),
      offers,
      vacancies
    );
  };

  const deleteProduct = async (id: string) => {
    await persist(
      products.filter((p) => p.id !== id),
      offers,
      vacancies
    );
  };

  const addOffer = async (offer: OfferPromo) => {
    await persist(products, [offer, ...offers], vacancies);
  };

  const updateOffer = async (id: string, updated: OfferPromo) => {
    await persist(
      products,
      offers.map((o) => (o.id === id ? updated : o)),
      vacancies
    );
  };

  const deleteOffer = async (id: string) => {
    await persist(
      products,
      offers.filter((o) => o.id !== id),
      vacancies
    );
  };

  const toggleOfferActive = async (id: string) => {
    await persist(
      products,
      offers.map((o) => (o.id === id ? { ...o, active: !o.active } : o)),
      vacancies
    );
  };

  const addVacancy = async (vacancy: VacancyAd) => {
    await persist(products, offers, [vacancy, ...vacancies]);
  };

  const updateVacancy = async (id: string, updated: VacancyAd) => {
    await persist(
      products,
      offers,
      vacancies.map((v) => (v.id === id ? updated : v))
    );
  };

  const deleteVacancy = async (id: string) => {
    await persist(
      products,
      offers,
      vacancies.filter((v) => v.id !== id)
    );
  };

  const toggleVacancyActive = async (id: string) => {
    await persist(
      products,
      offers,
      vacancies.map((v) => (v.id === id ? { ...v, active: !v.active } : v))
    );
  };

  const resetCatalog = async () => {
    await persist(ALL_MENU_ITEMS, DEFAULT_OFFERS, DEFAULT_VACANCIES);
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        offers,
        vacancies,
        hydrated,
        saving,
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
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error("useCatalog must be used within CatalogProvider");
  }
  return ctx;
}
