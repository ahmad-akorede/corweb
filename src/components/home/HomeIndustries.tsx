"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { industries } from "@/data/industries";
import { cn } from "@/lib/cn";

export function HomeIndustries() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="industries" tone="surface">
      <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            Industries
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Technology shaped for sector realities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Cordova works across industries where software, infrastructure and
            digital systems need to align with how organisations actually
            operate.
          </p>
        </motion.div>
        <Link
          href="/industries/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
        >
          Explore industries
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
        {industries.map((industry, index) => (
          <Link
            key={industry.id}
            href={industry.href}
            className={cn(
              "group overflow-hidden rounded-[1.5rem] bg-white shadow-[0_10px_30px_rgba(16,24,40,0.04)] transition-transform duration-300 hover:-translate-y-0.5",
              index < 2 ? "xl:col-span-3" : "xl:col-span-2",
            )}
          >
            <div
              className={cn(
                "relative overflow-hidden",
                index < 2 ? "aspect-[16/10]" : "aspect-[16/11]",
              )}
            >
              <Image
                src={industry.image}
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-heading text-xl font-semibold text-navy transition-colors group-hover:text-primary">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {industry.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
