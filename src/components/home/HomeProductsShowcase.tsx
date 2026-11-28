"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { company } from "@/data/company";
import {
  getFeaturedProducts,
  getProductsByCategory,
  productCategories,
  type Product,
  type ProductCategoryId,
} from "@/data/products";
import { cn } from "@/lib/cn";

const secondaryCategoryOrder: ProductCategoryId[] = [
  "fintech",
  "enterprise",
  "commerce",
  "education",
];

function FeaturedProduct({
  product,
  reverse = false,
}: {
  product: Product;
  reverse?: boolean;
}) {
  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-[1.75rem] bg-navy text-white lg:grid-cols-12",
        reverse && "lg:[&>*:first-child]:order-2",
      )}
    >
      <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-12">
        <p className="text-eyebrow text-accent">{product.name}</p>
        <h3 className="font-heading text-product mt-4 max-w-[12ch] text-white">
          {product.headline ?? product.name}
        </h3>
        <p className="text-body mt-4 max-w-sm text-white/65">
          {product.summary}
        </p>
        <div className="mt-8">
          <Button href={product.website} variant="secondary" size="lg">
            Explore {product.name}
          </Button>
        </div>
      </div>
      <div className="relative min-h-[17rem] sm:min-h-[22rem] lg:col-span-7 lg:min-h-[28rem]">
        <Image
          src={product.image}
          alt={`${product.name} visual`}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover"
        />
      </div>
    </article>
  );
}

export function HomeProductsShowcase() {
  const reduceMotion = useReducedMotion();
  const featured = getFeaturedProducts();

  return (
    <Section id="products" tone="default" className="lg:py-28">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8"
        >
          <p className="text-eyebrow mb-4 text-accent">
            {company.productsIntro.eyebrow}
          </p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {company.productsIntro.headline}
          </h2>
        </motion.div>
        <div className="lg:col-span-4 lg:justify-self-end lg:text-right">
          <p className="text-body max-w-sm text-muted lg:ml-auto">
            {company.productsIntro.description}
          </p>
          <Link
            href="/products/"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
          >
            View portfolio
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {featured.map((product, index) => (
          <FeaturedProduct
            key={product.id}
            product={product}
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {secondaryCategoryOrder.map((categoryId) => {
          const category = productCategories.find((item) => item.id === categoryId);
          const categoryProducts = getProductsByCategory(categoryId).filter(
            (product) => !product.featured && product.showOnHome !== false,
          );

          if (!category || categoryProducts.length === 0) {
            return null;
          }

          return (
            <div key={category.id}>
              <p className="text-eyebrow text-muted">{category.label}</p>
              <ul className="mt-5 space-y-4">
                {categoryProducts.map((product) => (
                  <li key={product.id}>
                    <a
                      href={product.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 pt-1">
                        <h3 className="font-heading text-card-title text-navy transition-colors group-hover:text-primary">
                          {product.name}
                        </h3>
                        <p className="text-body mt-1 line-clamp-2 text-muted">
                          {product.summary}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
