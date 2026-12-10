"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { ALL_MENU_ITEMS, MenuItem } from "@/data/menuData";
import { DEFAULT_OFFERS, OfferPromo } from "@/data/offersData";
import { DEFAULT_VACANCIES, VacancyAd } from "@/data/vacanciesData";

const STORAGE_KEY = "isnapulla_catalog_v1";
const SYNC_CHANNEL = "isnapulla_catalog_sync";

interface CatalogState {
  products: MenuItem[];
  offers: OfferPromo[];
  vacancies: VacancyAd[];
  updatedAt?: string;
}

export interface PersistResult {
  ok: boolean;
  persistedToDisk: boolean;
  error?: string;
}

interface CatalogContextValue {
  products: MenuItem[];
  offers: OfferPromo[];
  vacancies: VacancyAd[];
  hydrated: boolean;
  saving: boolean;
  syncError: string | null;
  lastSyncedAt: string | null;
  refreshCatalog: () => Promise<void>;
  addProduct: (item: MenuItem) => Promise<PersistResult>;
  updateProduct: (id: string, updated: MenuItem) => Promise<PersistResult>;
  deleteProduct: (id: string) => Promise<PersistResult>;
  addOffer: (offer: OfferPromo) => Promise<PersistResult>;
  updateOffer: (id: string, updated: OfferPromo) => Promise<PersistResult>;
  deleteOffer: (id: string) => Promise<PersistResult>;
  toggleOfferActive: (id: string) => Promise<PersistResult>;
  addVacancy: (vacancy: VacancyAd) => Promise<PersistResult>;
  updateVacancy: (id: string, updated: VacancyAd) => Promise<PersistResult>;
  deleteVacancy: (id: string) => Promise<PersistResult>;
  toggleVacancyActive: (id: string) => Promise<PersistResult>;
  resetCatalog: () => Promise<PersistResult>;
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
        updatedAt: parsed.updatedAt,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeLocalCatalog(state: CatalogState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [products, setProducts] = useState<MenuItem[]>(ALL_MENU_ITEMS);
  const [offers, setOffers] = useState<OfferPromo[]>(DEFAULT_OFFERS);
  const [vacancies, setVacancies] = useState<VacancyAd[]>(DEFAULT_VACANCIES);
  const [hydrated, setHydrated] = useState(false);
  const [saving, setSaving] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  // Refs updated inside effects/handlers only so async callbacks always read fresh state
  const stateRef = useRef<CatalogState>({
    products: ALL_MENU_ITEMS,
    offers: DEFAULT_OFFERS,
    vacancies: DEFAULT_VACANCIES,
  });
  const serverVersionRef = useRef<string | null>(null);
  const isSavingRef = useRef(false);
  const lastMutationAtRef = useRef(0);
  const autoHealedRef = useRef(false);

  const applyState = useCallback(
    (next: CatalogState, writeLocal = true) => {
      stateRef.current = next;
      setProducts(next.products);
      setOffers(next.offers);
      setVacancies(next.vacancies);
      if (next.updatedAt) {
        serverVersionRef.current = next.updatedAt;
        setLastSyncedAt(next.updatedAt);
      }
      if (writeLocal) {
        writeLocalCatalog(next);
      }
    },
    []
  );

  const syncFromServer = useCallback(
    async (force = false) => {
      if (isSavingRef.current && !force) return;
      const requestStartedAt = Date.now();

      try {
        const res = await fetch(`/api/catalog?t=${requestStartedAt}`, {
          cache: "no-store",
        });
        if (!res.ok) return;

        // Discard response if a local write started after this GET left the browser
        if (!force && lastMutationAtRef.current > requestStartedAt) {
          return;
        }

        const data = (await res.json()) as Partial<CatalogState> & {
          fromDisk?: boolean;
          hasServerData?: boolean;
          updatedAt?: string;
        };

        const serverHasData = Boolean(data.hasServerData || data.fromDisk);
        const local = readLocalCatalog();

        if (serverHasData) {
          const nextState: CatalogState = {
            products: Array.isArray(data.products)
              ? data.products
              : ALL_MENU_ITEMS,
            offers: Array.isArray(data.offers) ? data.offers : DEFAULT_OFFERS,
            vacancies: Array.isArray(data.vacancies)
              ? data.vacancies
              : DEFAULT_VACANCIES,
            updatedAt: data.updatedAt,
          };

          if (force || data.updatedAt !== serverVersionRef.current) {
            applyState(nextState, true);
          }
          setSyncError(null);
        } else if (local && !autoHealedRef.current) {
          // Heal backend store once if desktop had offline/localStorage changes before disk store existed
          autoHealedRef.current = true;
          applyState(local, false);
          if (local.updatedAt || local.vacancies.length > 0) {
            try {
              const pushRes = await fetch("/api/catalog", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  products: local.products,
                  offers: local.offers,
                  vacancies: local.vacancies,
                }),
              });
              if (pushRes.ok) {
                const pushed = (await pushRes.json()) as Partial<CatalogState>;
                if (pushed.updatedAt) {
                  serverVersionRef.current = pushed.updatedAt;
                  setLastSyncedAt(pushed.updatedAt);
                }
              }
            } catch {
              // Ignore silent heal network errors
            }
          }
        } else if (!local) {
          const fallbackState: CatalogState = {
            products: Array.isArray(data.products)
              ? data.products
              : ALL_MENU_ITEMS,
            offers: Array.isArray(data.offers) ? data.offers : DEFAULT_OFFERS,
            vacancies: Array.isArray(data.vacancies)
              ? data.vacancies
              : DEFAULT_VACANCIES,
          };
          applyState(fallbackState, false);
        }
      } catch {
        // Fallback to localStorage cleanly on network error
        const local = readLocalCatalog();
        if (local && !serverVersionRef.current) {
          applyState(local, false);
        }
      } finally {
        setHydrated(true);
      }
    },
    [applyState]
  );

  // Initial sync + real-time listeners across devices (poll/focus/visibility) & tabs (storage/BroadcastChannel)
  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      void syncFromServer(true);
    }, 0);

    const onFocus = () => {
      void syncFromServer(false);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncFromServer(false);
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Partial<CatalogState>;
          if (Array.isArray(parsed.products) && Array.isArray(parsed.offers)) {
            applyState(
              {
                products: parsed.products,
                offers: parsed.offers,
                vacancies: Array.isArray(parsed.vacancies)
                  ? parsed.vacancies
                  : DEFAULT_VACANCIES,
                updatedAt: parsed.updatedAt,
              },
              false
            );
          }
        } catch {
          // ignore
        }
      }
    };

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(SYNC_CHANNEL);
      channel.onmessage = (event) => {
        const msg = event.data as { type?: string; state?: CatalogState };
        if (msg?.type === "catalog-updated" && msg.state) {
          applyState(msg.state, false);
        }
      };
    }

    const pollId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void syncFromServer(false);
      }
    }, 5000);

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("storage", onStorage);

    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(pollId);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, [applyState, syncFromServer]);

  // Refresh whenever the user navigates between routes (e.g. /admin -> /)
  useEffect(() => {
    if (!hydrated) return;
    const navTimer = window.setTimeout(() => {
      void syncFromServer(false);
    }, 0);
    return () => window.clearTimeout(navTimer);
  }, [pathname, hydrated, syncFromServer]);

  const persist = async (
    nextProducts: MenuItem[],
    nextOffers: OfferPromo[],
    nextVacancies: VacancyAd[]
  ): Promise<PersistResult> => {
    const nowIso = new Date().toISOString();
    lastMutationAtRef.current = Date.now();
    isSavingRef.current = true;
    setSaving(true);
    setSyncError(null);

    const optimisticState: CatalogState = {
      products: nextProducts,
      offers: nextOffers,
      vacancies: nextVacancies,
      updatedAt: nowIso,
    };

    applyState(optimisticState, true);

    if (typeof BroadcastChannel !== "undefined") {
      try {
        const ch = new BroadcastChannel(SYNC_CHANNEL);
        ch.postMessage({ type: "catalog-updated", state: optimisticState });
        ch.close();
      } catch {
        // Ignore BroadcastChannel errors
      }
    }

    try {
      const res = await fetch("/api/catalog", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: nextProducts,
          offers: nextOffers,
          vacancies: nextVacancies,
        }),
      });

      if (!res.ok) {
        const errMsg = `Server returned status ${res.status}`;
        setSyncError(errMsg);
        return { ok: false, persistedToDisk: false, error: errMsg };
      }

      const saved = (await res.json()) as Partial<CatalogState> & {
        persistedToDisk?: boolean;
      };

      const confirmedState: CatalogState = {
        products: Array.isArray(saved.products) ? saved.products : nextProducts,
        offers: Array.isArray(saved.offers) ? saved.offers : nextOffers,
        vacancies: Array.isArray(saved.vacancies)
          ? saved.vacancies
          : nextVacancies,
        updatedAt: saved.updatedAt || nowIso,
      };

      applyState(confirmedState, true);
      const persistedToDisk = Boolean(saved.persistedToDisk);
      if (!persistedToDisk) {
        setSyncError("Saved in server memory only (disk storage unavailable)");
      }
      return { ok: true, persistedToDisk };
    } catch {
      const errMsg = "Network error reaching backend /api/catalog";
      setSyncError(errMsg);
      return { ok: false, persistedToDisk: false, error: errMsg };
    } finally {
      isSavingRef.current = false;
      setSaving(false);
    }
  };

  const refreshCatalog = async () => {
    await syncFromServer(true);
  };

  const addProduct = async (item: MenuItem) => {
    const curr = stateRef.current;
    return persist([item, ...curr.products], curr.offers, curr.vacancies);
  };

  const updateProduct = async (id: string, updated: MenuItem) => {
    const curr = stateRef.current;
    return persist(
      curr.products.map((p) => (p.id === id ? updated : p)),
      curr.offers,
      curr.vacancies
    );
  };

  const deleteProduct = async (id: string) => {
    const curr = stateRef.current;
    return persist(
      curr.products.filter((p) => p.id !== id),
      curr.offers,
      curr.vacancies
    );
  };

  const addOffer = async (offer: OfferPromo) => {
    const curr = stateRef.current;
    return persist(curr.products, [offer, ...curr.offers], curr.vacancies);
  };

  const updateOffer = async (id: string, updated: OfferPromo) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers.map((o) => (o.id === id ? updated : o)),
      curr.vacancies
    );
  };

  const deleteOffer = async (id: string) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers.filter((o) => o.id !== id),
      curr.vacancies
    );
  };

  const toggleOfferActive = async (id: string) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers.map((o) => (o.id === id ? { ...o, active: !o.active } : o)),
      curr.vacancies
    );
  };

  const addVacancy = async (vacancy: VacancyAd) => {
    const curr = stateRef.current;
    return persist(curr.products, curr.offers, [vacancy, ...curr.vacancies]);
  };

  const updateVacancy = async (id: string, updated: VacancyAd) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers,
      curr.vacancies.map((v) => (v.id === id ? updated : v))
    );
  };

  const deleteVacancy = async (id: string) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers,
      curr.vacancies.filter((v) => v.id !== id)
    );
  };

  const toggleVacancyActive = async (id: string) => {
    const curr = stateRef.current;
    return persist(
      curr.products,
      curr.offers,
      curr.vacancies.map((v) =>
        v.id === id ? { ...v, active: !v.active } : v
      )
    );
  };

  const resetCatalog = async () => {
    return persist(ALL_MENU_ITEMS, DEFAULT_OFFERS, DEFAULT_VACANCIES);
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        offers,
        vacancies,
        hydrated,
        saving,
        syncError,
        lastSyncedAt,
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
