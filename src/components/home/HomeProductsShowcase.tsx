"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import {
  getFeaturedProducts,
  getSecondaryProducts,
  productCategories,
  type Product,
} from "@/data/products";
import { cn } from "@/lib/cn";

function FeaturedProduct({
  product,
  reverse = false,
}: {
  product: Product;
  reverse?: boolean;
}) {
  const category = productCategories.find((item) => item.id === product.category);

  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-[1.75rem] bg-navy text-white lg:grid-cols-2",
        reverse && "lg:[&>*:first-child]:order-2",
      )}
    >
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <p className="text-xs font-medium tracking-[0.14em] text-accent uppercase">
          {category?.label}
        </p>
        <h3 className="font-heading mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {product.name}
        </h3>
        {product.tagline ? (
          <p className="mt-2 text-base text-white/70">{product.tagline}</p>
        ) : null}
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/65">
          {product.summary}
        </p>
        <div className="mt-8">
          <Button href={product.href} variant="secondary" size="lg">
            Explore {product.name}
          </Button>
        </div>
      </div>
      <div className="relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-full">
        <Image
          src={product.image}
          alt={`${product.name} product context`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </article>
  );
}

function SecondaryProductCard({ product }: { product: Product }) {
  const category = productCategories.find((item) => item.id === product.category);

  return (
    <Link
      href={product.href}
      className="group overflow-hidden rounded-2xl border border-border bg-white transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(16,24,40,0.08)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
          {category?.label}
        </p>
        <h3 className="font-heading mt-2 text-xl font-semibold text-navy transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {product.tagline ?? product.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
          View product
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function HomeProductsShowcase() {
  const reduceMotion = useReducedMotion();
  const featured = getFeaturedProducts();
  const secondary = getSecondaryProducts();

  return (
    <Section id="products" tone="default">
      <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            Our platforms
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Products built for real operating environments
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Explore Cordova&apos;s portfolio across financial technology,
            enterprise systems, commerce and mobility.
          </p>
        </motion.div>
        <Link
          href="/products/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
        >
          View all products
          <ArrowUpRight className="h-4 w-4" />
        </Link>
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

      <div className="mt-14">
        <h3 className="font-heading mb-6 text-xl font-semibold text-navy sm:text-2xl">
          More from the portfolio
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {secondary.map((product) => (
            <SecondaryProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Section>
  );
}
