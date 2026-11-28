"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { innovationsPage } from "@/data/innovationsPage";
import { products, type Product } from "@/data/products";

function InnovationCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const accent = product.accent ?? "#4778C7";
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.a
      id={product.slug}
      href={product.website}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.05 }}
      className="group relative block scroll-mt-28 overflow-hidden border border-navy/10 bg-white"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 z-20 h-full w-1 transition-all duration-500 group-hover:w-2"
        style={{ backgroundColor: accent }}
      />

      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[280px] overflow-hidden sm:min-h-[340px] lg:min-h-[480px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover grayscale-[15%] transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-navy/25 transition group-hover:bg-navy/10" />
          <span className="absolute top-8 left-8 font-heading text-sm font-medium text-white/70">
            {number}
          </span>
          <span className="absolute bottom-8 left-8 text-[9px] tracking-[0.3em] text-white/60 uppercase">
            {product.domains}
          </span>
        </div>

        <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accent }}
              />
              <span
                className="text-[9px] tracking-[0.3em] uppercase"
                style={{ color: accent }}
              >
                Innovation
              </span>
            </div>

            <h3 className="font-heading max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.05em] text-navy md:text-6xl">
              {product.name}
            </h3>

            {product.headline ? (
              <p className="font-heading mt-5 max-w-xl text-xl leading-tight text-navy/35 md:text-2xl">
                {product.headline}
              </p>
            ) : null}

            <p className="mt-7 max-w-xl text-sm leading-7 text-muted">
              {product.summary}
            </p>

            {product.tags?.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-navy/10 px-3 py-2 text-[9px] tracking-[0.15em] text-muted uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-navy/10 pt-6">
            <span className="text-[9px] tracking-[0.3em] text-muted uppercase">
              Explore innovation
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 text-navy transition duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function InnovationsList() {
  const reduceMotion = useReducedMotion();
  const { catalogue } = innovationsPage;

  return (
    <section id="catalogue" className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container className="max-w-[1400px]">
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="text-[9px] tracking-[0.3em] text-accent uppercase">
              {catalogue.eyebrow}
            </p>
            <h2 className="font-heading mt-5 text-4xl font-semibold leading-none tracking-[-0.05em] text-navy md:text-6xl">
              {catalogue.headlineLead}
              <br />
              <span className="text-navy/30">{catalogue.headlineTrail}</span>
            </h2>
          </motion.div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="max-w-sm text-base leading-7 text-muted lg:col-span-5 lg:justify-self-end lg:text-right"
          >
            {catalogue.description}
          </motion.p>
        </div>

        <div className="space-y-8 lg:space-y-10">
          {products.map((product, index) => (
            <InnovationCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
