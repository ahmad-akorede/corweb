"use client";

import Image from "next/image";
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
      <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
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

      <div className="space-y-14 lg:space-y-16">
        {ecosystem.groups.map((group, groupIndex) => {
          const groupProducts = group.productIds
            .map((id) => getProductById(id))
            .filter((product) => product != null);

          return (
            <motion.div
              key={group.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.04 }}
            >
              <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-navy/10 pb-4">
                <h3 className="font-heading text-sm font-semibold tracking-[0.14em] text-navy uppercase">
                  {group.label}
                </h3>
                <span className="text-xs tracking-[0.16em] text-muted uppercase">
                  {String(groupProducts.length).padStart(2, "0")}
                </span>
              </div>

              <ul
                className={
                  groupProducts.length >= 4
                    ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
                    : "grid max-w-3xl gap-6 sm:grid-cols-2 lg:gap-5"
                }
              >
                {groupProducts.map((product) => (
                  <li key={product.id}>
                    <Link href={product.href} className="group block">
                      <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-white">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 22vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-heading text-lg font-medium tracking-tight text-navy transition-colors group-hover:text-primary">
                            {product.name}
                          </h4>
                          <p className="text-body mt-2 line-clamp-3 text-muted">
                            {product.summary}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14 border-t border-border pt-8">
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
