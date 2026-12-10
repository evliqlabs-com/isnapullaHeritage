import { promises as fs } from "fs";
import path from "path";
import { connection } from "next/server";
import { ALL_MENU_ITEMS, MenuItem } from "@/data/menuData";
import { DEFAULT_OFFERS, OfferPromo } from "@/data/offersData";
import { DEFAULT_VACANCIES, VacancyAd } from "@/data/vacanciesData";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "catalog.json");

interface CatalogPayload {
  products: MenuItem[];
  offers: OfferPromo[];
  vacancies: VacancyAd[];
  updatedAt: string;
}

const globalForCatalog = globalThis as typeof globalThis & {
  __ISNAPULLA_CATALOG_CACHE__?: CatalogPayload;
};

async function readStore(): Promise<
  CatalogPayload & { fromDisk: boolean; hasServerData: boolean }
> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CatalogPayload>;
    const payload: CatalogPayload = {
      products: Array.isArray(parsed.products)
        ? parsed.products
        : ALL_MENU_ITEMS,
      offers: Array.isArray(parsed.offers) ? parsed.offers : DEFAULT_OFFERS,
      vacancies: Array.isArray(parsed.vacancies)
        ? parsed.vacancies
        : DEFAULT_VACANCIES,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
    globalForCatalog.__ISNAPULLA_CATALOG_CACHE__ = payload;
    return {
      ...payload,
      fromDisk: true,
      hasServerData: true,
    };
  } catch {
    if (globalForCatalog.__ISNAPULLA_CATALOG_CACHE__) {
      return {
        ...globalForCatalog.__ISNAPULLA_CATALOG_CACHE__,
        fromDisk: false,
        hasServerData: true,
      };
    }

    return {
      products: ALL_MENU_ITEMS,
      offers: DEFAULT_OFFERS,
      vacancies: DEFAULT_VACANCIES,
      updatedAt: new Date(0).toISOString(),
      fromDisk: false,
      hasServerData: false,
    };
  }
}

export async function GET() {
  await connection();
  const store = await readStore();
  return Response.json(store, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      Pragma: "no-cache",
    },
  });
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as Partial<CatalogPayload>;
    const current = await readStore();

    const next: CatalogPayload = {
      products: Array.isArray(body.products) ? body.products : current.products,
      offers: Array.isArray(body.offers) ? body.offers : current.offers,
      vacancies: Array.isArray(body.vacancies)
        ? body.vacancies
        : current.vacancies,
      updatedAt: new Date().toISOString(),
    };

    globalForCatalog.__ISNAPULLA_CATALOG_CACHE__ = next;

    let persistedToDisk = true;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(STORE_PATH, JSON.stringify(next, null, 2), "utf-8");
    } catch {
      persistedToDisk = false;
    }

    return Response.json(
      {
        ...next,
        fromDisk: persistedToDisk,
        hasServerData: true,
        persistedToDisk,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch {
    return Response.json({ error: "Invalid catalog payload" }, { status: 400 });
  }
}
