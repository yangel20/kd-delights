import type { StructureResolver } from "sanity/structure";

/** Sidebar: products grouped by category first, then the full lists. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("KD Delights")
    .items([
      S.listItem()
        .title("Menu by category")
        .child(
          S.documentTypeList("category")
            .title("Categories")
            .defaultOrdering([{ field: "order", direction: "asc" }])
            .child((categoryId) =>
              S.documentList()
                .title("Products")
                .schemaType("product")
                .filter('_type == "product" && category._ref == $categoryId')
                .params({ categoryId })
                .defaultOrdering([{ field: "order", direction: "asc" }])
                .initialValueTemplates([
                  S.initialValueTemplateItem("product-in-category", { categoryId }),
                ]),
            ),
        ),
      S.divider(),
      S.documentTypeListItem("product").title("All products"),
      S.documentTypeListItem("category").title("Categories"),
    ]);
