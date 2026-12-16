import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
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
      description: "Short name used by the website. Click Generate.",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "order",
      title: "Order on the menu",
      description: "1 is shown first.",
      type: "number",
      initialValue: 1,
      validation: (r) => r.required().integer().min(1),
    }),
  ],
  orderings: [{ title: "Menu order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", order: "order" }, prepare: ({ title, order }) => ({ title, subtitle: `Order ${order}` }) },
});
