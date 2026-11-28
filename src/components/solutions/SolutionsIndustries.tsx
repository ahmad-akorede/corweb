"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsIndustries() {
  const reduceMotion = useReducedMotion();
  const { industries } = solutionsPage;

  return (
    <Section id="industries" tone="surface" className="lg:py-28">
      <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <p className="text-eyebrow mb-5 text-accent">{industries.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {industries.headline}
          </h2>
        </motion.div>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-body max-w-md text-muted lg:col-span-5 lg:justify-self-end lg:text-right"
        >
          {industries.description}
        </motion.p>
      </div>

      <ul className="space-y-3">
        {industries.items.map((industry, index) => (
          <motion.li
            key={industry.id}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Link
              href={industry.href}
              className="group relative grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(16,24,40,0.08)] sm:grid-cols-12"
            >
              <div className="relative aspect-[16/10] sm:col-span-4 sm:aspect-auto sm:min-h-[9.5rem] lg:col-span-3">
                <Image
                  src={industry.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 28vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy/20 transition-colors duration-300 group-hover:bg-navy/10" />
                <span className="absolute top-4 left-4 font-heading text-sm tracking-[0.16em] text-white uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col justify-center gap-3 px-6 py-6 sm:col-span-7 sm:px-8 lg:col-span-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <h3 className="font-heading text-product text-navy transition-colors group-hover:text-primary lg:min-w-[16rem]">
                  {industry.name}
                </h3>
                <p className="text-body max-w-md text-muted lg:flex-1">
                  {industry.description}
                </p>
              </div>

              <div className="hidden items-center justify-center border-l border-border sm:col-span-1 sm:flex">
                <span className="flex h-10 w-10 items-center justify-center border border-border text-navy transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
