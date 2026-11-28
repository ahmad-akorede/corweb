"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { company } from "@/data/company";
import { industries } from "@/data/industries";
import { cn } from "@/lib/cn";

export function HomeIndustries() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="industries" tone="surface" className="lg:py-28">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <p className="text-eyebrow mb-4 text-accent">
            {company.industriesIntro.eyebrow}
          </p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {company.industriesIntro.headline}
          </h2>
        </motion.div>
        <p className="text-body max-w-sm text-muted lg:col-span-5 lg:justify-self-end lg:text-right">
          {company.industriesIntro.description}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        {industries.map((industry, index) => (
          <Link
            key={industry.id}
            href={industry.href}
            className={cn(
              "group relative min-h-[14rem] overflow-hidden rounded-[1.35rem] lg:min-h-[17rem]",
              index === 0 || index === 1
                ? "lg:col-span-6"
                : "lg:col-span-4",
            )}
          >
            <Image
              src={industry.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <h3 className="font-heading text-card-title text-white">
                {industry.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
