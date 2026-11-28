import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";
import { productCategories, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Discover Cordova products across financial technology, enterprise software, commerce and mobility.",
};

export default function ProductsPage() {
  return (
    <PlaceholderPage
      eyebrow="Products"
      title="Platforms across finance, enterprise and commerce"
      description="Cordova’s product portfolio is organised by domain and managed from a single source of truth for consistent presentation across the site."
    >
      <div className="space-y-12">
        {productCategories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category.id,
          );

          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-28"
            >
              <h2 className="font-heading text-2xl font-semibold text-navy">
                {category.label}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {category.description}
              </p>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {categoryProducts.map((product) => (
                  <li
                    key={product.id}
                    id={product.slug}
                    className="scroll-mt-28 border-t border-border pt-4"
                  >
                    <h3 className="font-heading text-lg font-semibold text-navy">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {product.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </PlaceholderPage>
  );
}
