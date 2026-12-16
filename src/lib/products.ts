/**
 * Single data layer for the site. Pages only call the functions below.
 *
 * - PUBLIC_SANITY_PROJECT_ID set: categories and products come from Sanity
 *   at build time (the owner edits them in the Studio). Business details and
 *   reviews still come from products.json.
 * - Not set: everything comes from src/data/products.json (mock content).
 */
import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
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
  /** URL of the picture (a /public path or a Sanity CDN URL). */
  image: string;
  /** Alt text. Falls back to "Illustration of <name>" for the mock pictures. */
  imageAlt?: string;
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
const SANITY_DATASET = import.meta.env.PUBLIC_SANITY_DATASET || "production";

/** Product as stored in Sanity (see studio/schemaTypes/product.ts). */
interface SanityProduct {
  slug: string;
  name: string;
  category: string;
  description: string;
  price?: number | null;
  priceIsPlaceholder?: boolean;
  image: { asset: { _ref: string }; alt?: string; hotspot?: unknown; crop?: unknown };
  featured?: boolean;
  order: number;
  flavorsToChoose?: number;
  flavors?: string[];
  toppings?: { choices?: string[]; extraCost?: number; extraCostIsConfirmed?: boolean };
}

const QUERY = `{
  "categories": *[_type == "category" && defined(slug.current)] | order(order asc) {
    "id": slug.current, name, order
  },
  "products": *[_type == "product" && defined(slug.current) && defined(category->slug.current) && defined(image.asset)] | order(order asc) {
    "slug": slug.current, name, "category": category->slug.current, description,
    price, priceIsPlaceholder, image, featured, order, flavorsToChoose, flavors, toppings
  }
}`;

async function loadFromSanity(projectId: string): Promise<SiteData> {
  // Public dataset, read at build time: no token needed. useCdn: false so a
  // rebuild right after the owner publishes sees the new content.
  const client = createClient({ projectId, dataset: SANITY_DATASET, apiVersion: "2025-02-19", useCdn: false });
  const builder = createImageUrlBuilder(client);

  const res = await client.fetch<{ categories: Category[]; products: SanityProduct[] }>(QUERY);
  if (res.products.length === 0) {
    // Fail the build instead of publishing an empty menu; Cloudflare keeps the last good deploy.
    throw new Error(`[products] Sanity ${projectId}/${SANITY_DATASET} returned no published products`);
  }

  const products: Product[] = res.products.map((p) => ({
    id: p.slug,
    name: p.name,
    category: p.category,
    description: p.description,
    price: p.price ?? null,
    priceIsPlaceholder: p.priceIsPlaceholder ?? false,
    // Square crop that respects the hotspot the owner sets in the Studio.
    image: builder.image(p.image).width(1200).height(1200).fit("crop").auto("format").url(),
    imageAlt: p.image.alt || p.name,
    featured: p.featured ?? false,
    order: p.order,
    options: p.flavors?.length
      ? {
          flavorsToChoose: p.flavorsToChoose ?? 1,
          flavors: p.flavors,
          toppings: p.toppings?.choices?.length
            ? {
                choices: p.toppings.choices,
                extraCost: p.toppings.extraCost ?? 0,
                extraCostIsConfirmed: p.toppings.extraCostIsConfirmed ?? false,
              }
            : undefined,
        }
      : undefined,
  }));

  console.log(`[products] Loaded ${products.length} products from Sanity (${projectId}/${SANITY_DATASET})`);
  const json = data as SiteData;
  return { business: json.business, reviews: json.reviews, categories: res.categories, products };
}

// Many pages call load() during one build, so fetch once and reuse.
let cached: Promise<SiteData> | undefined;

async function load(): Promise<SiteData> {
  if (!SANITY_PROJECT_ID) return data as SiteData;
  cached ??= loadFromSanity(SANITY_PROJECT_ID);
  return cached;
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
