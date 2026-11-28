"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/data/about";
import { getProductById } from "@/data/products";

export function AboutEcosystem() {
  const reduceMotion = useReducedMotion();
  const { ecosystem } = aboutPage;

  return (
    <Section id="ecosystem" tone="surface" className="lg:py-28">
      <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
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
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-body max-w-md text-muted lg:col-span-5 lg:justify-self-end lg:text-right"
        >
          {ecosystem.description}
        </motion.p>
      </div>

      <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
        {ecosystem.groups.map((group, groupIndex) => {
          const groupProducts = group.productIds
            .map((id) => getProductById(id))
            .filter((product) => product != null);

          return (
            <motion.div
              key={group.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
              className="border-t border-navy/15 pt-6"
            >
              <p className="text-eyebrow text-muted">{group.label}</p>
              <ul className="mt-6 space-y-6">
                {groupProducts.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={product.href}
                      className="group flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-heading text-card-title text-navy transition-colors group-hover:text-primary">
                          {product.name}
                        </h3>
                        <p className="text-body mt-2 text-muted">
                          {product.summary}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <Link
          href="/products/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
        >
          View full product portfolio
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
