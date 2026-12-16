import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "KD Delights",

  projectId: "hzhn3tvp",
  dataset: "production",

  plugins: [
    structureTool({ structure }),
    // GROQ query playground, for the developer.
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // "+ Create" inside a category opens a product already set to that category.
    templates: (prev) => [
      ...prev,
      {
        id: "product-in-category",
        title: "Product in this category",
        schemaType: "product",
        parameters: [{ name: "categoryId", type: "string" }],
        value: ({ categoryId }: { categoryId: string }) => ({
          category: { _type: "reference", _ref: categoryId },
        }),
      },
    ],
  },
});
