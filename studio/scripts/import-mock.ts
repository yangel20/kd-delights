/**
 * One-time import of the mock menu from ../src/data/products.json into Sanity.
 *
 *   cd studio && npm run import-mock
 *
 * Uses your `sanity login` session (no token to copy). Safe to run again:
 * documents have fixed IDs and are replaced, and Sanity reuses identical
 * image uploads instead of storing them twice. It does NOT delete anything,
 * so products the owner added in the Studio are left alone, but it WILL
 * overwrite edits to the 9 mock products, so don't rerun it after the
 * owner starts editing.
 */
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });

const repoRoot = resolve(process.cwd(), "..");
const data = JSON.parse(readFileSync(resolve(repoRoot, "src/data/products.json"), "utf8"));

type JsonProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: number | null;
  priceIsPlaceholder?: boolean;
  image: string;
  featured: boolean;
  order: number;
  options?: {
    flavorsToChoose: number;
    flavors: string[];
    toppings?: { extraCost: number; extraCostIsConfirmed: boolean; choices: string[] };
  };
};

async function uploadImage(publicPath: string) {
  const file = resolve(repoRoot, "public", publicPath.replace(/^\//, ""));
  const asset = await client.assets.upload("image", readFileSync(file), { filename: basename(file) });
  console.log(`  uploaded ${basename(file)} -> ${asset._id}`);
  return asset._id;
}

async function main() {
  console.log(`Importing into project ${client.config().projectId}, dataset ${client.config().dataset}`);
  const tx = client.transaction();

  for (const c of data.categories as { id: string; name: string; order: number }[]) {
    tx.createOrReplace({
      _id: `category-${c.id}`,
      _type: "category",
      name: c.name,
      slug: { _type: "slug", current: c.id },
      order: c.order,
    });
  }

  for (const p of data.products as JsonProduct[]) {
    const assetId = await uploadImage(p.image);
    tx.createOrReplace({
      _id: `product-${p.id}`,
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: p.id },
      category: { _type: "reference", _ref: `category-${p.category}` },
      image: {
        _type: "image",
        asset: { _type: "reference", _ref: assetId },
        alt: `Illustration of ${p.name}`,
      },
      description: p.description,
      price: p.price ?? undefined,
      priceIsPlaceholder: p.priceIsPlaceholder ?? false,
      featured: p.featured,
      order: p.order,
      ...(p.options && {
        flavorsToChoose: p.options.flavorsToChoose,
        flavors: p.options.flavors,
        ...(p.options.toppings && { toppings: { ...p.options.toppings } }),
      }),
    });
  }

  const res = await tx.commit();
  console.log(`Done: ${res.results.length} documents written (${data.categories.length} categories, ${data.products.length} products).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
