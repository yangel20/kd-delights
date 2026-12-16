import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Mirrors one entry of src/data/products.json. The website maps these
 * fields back to the same shape in src/lib/products.ts.
 */
export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fieldsets: [
    {
      name: "flavorOptions",
      title: "Flavors and toppings",
      description: "Only for products where the customer picks flavors, like Candied Fruit.",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "ID",
      description: "Short name used by the website. Click Generate after typing the name.",
      type: "slug",
      options: { source: "name", maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      description: "A square photo works best (about 1200 × 1200). Drag the circle to set the focus.",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Describe the photo",
          description: "For people using screen readers, e.g. “Pink strawberry cookie with white drizzle”.",
          type: "string",
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: "price",
      title: "Price ($)",
      description: "Leave empty to show “DM for price” on the website.",
      type: "number",
      validation: (r) => r.min(0).precision(2),
    }),
    defineField({
      name: "priceIsPlaceholder",
      title: "Sample price (not confirmed yet)",
      description: "Turn off once the price is real. While on, the website shows a “sample price” tag.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "featured",
      title: "Show on the home page",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Order in its category",
      description: "1 is shown first.",
      type: "number",
      initialValue: 1,
      validation: (r) => r.required().integer().min(1),
    }),
    defineField({
      name: "flavorsToChoose",
      title: "How many flavors the customer picks",
      type: "number",
      fieldset: "flavorOptions",
      validation: (r) => r.integer().min(1),
    }),
    defineField({
      name: "flavors",
      title: "Flavors",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      fieldset: "flavorOptions",
    }),
    defineField({
      name: "toppings",
      title: "Toppings",
      type: "object",
      fieldset: "flavorOptions",
      fields: [
        defineField({
          name: "choices",
          title: "Topping choices",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          options: { layout: "tags" },
        }),
        defineField({
          name: "extraCost",
          title: "Extra cost ($)",
          type: "number",
          validation: (r) => r.min(0).precision(2),
        }),
        defineField({
          name: "extraCostIsConfirmed",
          title: "Extra cost is confirmed",
          description: "If off, the website says “ask for price” instead of showing the amount.",
          type: "boolean",
          initialValue: false,
        }),
      ],
    }),
  ],
  orderings: [{ title: "Menu order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", category: "category.name", price: "price", placeholder: "priceIsPlaceholder", media: "image" },
    prepare: ({ title, category, price, placeholder, media }) => ({
      title,
      subtitle: [category, typeof price === "number" ? `$${price.toFixed(2)}${placeholder ? " (sample)" : ""}` : "DM for price"]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
