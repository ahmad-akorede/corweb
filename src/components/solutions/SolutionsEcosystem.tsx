"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getProductById } from "@/data/products";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsEcosystem() {
  const reduceMotion = useReducedMotion();
  const { ecosystem } = solutionsPage;

  const ecosystemProducts = ecosystem.productIds
    .map((id) => getProductById(id))
    .filter((product) => product != null);

  return (
    <Section id="ecosystem" tone="default" className="lg:py-28">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <p className="text-eyebrow mb-5 text-accent">{ecosystem.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {ecosystem.headline}
          </h2>
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="lg:col-span-5 lg:justify-self-end lg:text-right"
        >
          <p className="text-body max-w-md text-muted lg:ml-auto">
            {ecosystem.description}
          </p>
        </motion.div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ecosystemProducts.map((product, index) => (
          <motion.li
            key={product.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
          >
            <a
              href={product.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden border border-border bg-surface transition-colors hover:border-accent/35 hover:bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/10 transition-colors group-hover:bg-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-lg font-medium tracking-tight text-navy transition-colors group-hover:text-primary">
                    {product.name}
                  </h3>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </div>
                <p className="text-body mt-2 line-clamp-2 text-sm text-muted">
                  {product.summary}
                </p>
              </div>
            </a>
          </motion.li>
        ))}
      </ul>

      <div className="mt-12">
        <Button href={ecosystem.cta.href} variant="outline" size="lg">
          {ecosystem.cta.label}
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
