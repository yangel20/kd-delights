/**
 * Single data layer for the site.
 *
 * Today everything comes from src/data/products.json (mock content).
 * In build step 9, when PUBLIC_SANITY_PROJECT_ID is set, the same functions
 * will read from Sanity instead, so pages never need to change.
 */
import data from "../data/products.json";

export interface Business {
  name: string;
  tagline: string;
  location: string;
  instagram: string;
  howToOrder: string;
  payment: string[];
  logo: string;
  heroImage: string;
  aboutImage: string;
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface ProductOptions {
  flavorsToChoose: number;
  flavors: string[];
  toppings?: {
    extraCost: number;
    extraCostIsConfirmed: boolean;
    choices: string[];
  };
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  /** null or missing means "DM for price". */
  price?: number | null;
  priceIsPlaceholder?: boolean;
  image: string;
  featured: boolean;
  order: number;
  options?: ProductOptions;
}

export interface Review {
  id: string;
  source: string;
  /** Our paraphrase. Never shown as a quote unless permissionToQuote is true. */
  summary: string;
  permissionToQuote: boolean;
}

interface SiteData {
  business: Business;
  categories: Category[];
  products: Product[];
  reviews: Review[];
}

const SANITY_PROJECT_ID = import.meta.env.PUBLIC_SANITY_PROJECT_ID;

async function load(): Promise<SiteData> {
  if (SANITY_PROJECT_ID) {
    // TODO (build step 9): fetch from Sanity with GROQ and map to SiteData.
    // Until then, fall back to the mock JSON so the build never breaks.
    console.warn(
      "[products] PUBLIC_SANITY_PROJECT_ID is set but Sanity loading is not built yet; using products.json",
    );
  }
  return data as SiteData;
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export async function getBusiness(): Promise<Business> {
  return (await load()).business;
}

export async function getCategories(): Promise<Category[]> {
  return [...(await load()).categories].sort(byOrder);
}

export async function getProducts(): Promise<Product[]> {
  return [...(await load()).products].sort(byOrder);
}

/** Categories in order, each with its products in order. Empty categories are dropped. */
export async function getMenu(): Promise<(Category & { products: Product[] })[]> {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return categories
    .map((c) => ({ ...c, products: products.filter((p) => p.category === c.id) }))
    .filter((c) => c.products.length > 0);
}

/** Featured products, cookies first, then candied fruit (menu order). */
export async function getFeatured(): Promise<Product[]> {
  return (await getMenu()).flatMap((c) => c.products.filter((p) => p.featured));
}

export async function getReviews(): Promise<Review[]> {
  return (await load()).reviews;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}
