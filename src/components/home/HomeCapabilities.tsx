"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { capabilities } from "@/data/capabilities";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";

export function HomeCapabilities() {
  const reduceMotion = useReducedMotion();
  const featured = capabilities.filter((item) => item.featured);
  const secondary = capabilities.filter((item) => !item.featured);

  return (
    <Section id="capabilities" tone="surface" className="lg:py-28">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8"
        >
          <p className="text-eyebrow mb-4 text-accent">
            {company.capabilitiesIntro.eyebrow}
          </p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {company.capabilitiesIntro.headline}
          </h2>
        </motion.div>
        <p className="text-body max-w-sm text-muted lg:col-span-4 lg:justify-self-end lg:text-right">
          {company.capabilitiesIntro.description}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {featured.map((capability, index) => (
          <Link
            key={capability.id}
            href={capability.href}
            className={cn(
              "group relative overflow-hidden rounded-[1.5rem]",
              index === 0
                ? "min-h-[24rem] lg:col-span-7 lg:min-h-[28rem]"
                : "min-h-[24rem] lg:col-span-5 lg:min-h-[28rem]",
            )}
          >
            <Image
              src={capability.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className="font-heading text-product text-white">
                {capability.title}
              </h3>
              <p className="text-body mt-3 max-w-sm text-white/75">
                {capability.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                Explore
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}

        {secondary.map((capability, index) => (
          <Link
            key={capability.id}
            href={capability.href}
            className={cn(
              "group relative min-h-[16rem] overflow-hidden rounded-[1.5rem] lg:min-h-[18rem]",
              index === 0 ? "lg:col-span-4" : "lg:col-span-4",
            )}
          >
            <Image
              src={capability.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <h3 className="font-heading text-card-title text-white">
                {capability.title}
              </h3>
              <p className="text-body mt-2 text-white/70">{capability.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
