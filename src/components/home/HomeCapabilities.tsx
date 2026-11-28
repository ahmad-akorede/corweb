"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { capabilities } from "@/data/capabilities";
import { cn } from "@/lib/cn";

export function HomeCapabilities() {
  const reduceMotion = useReducedMotion();
  const [first, second, ...rest] = capabilities;

  return (
    <Section id="capabilities" tone="surface">
      <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            Capabilities
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Engineering across the full technology stack
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            From software products to financial infrastructure and enterprise
            systems — designed for organisations that need reliable delivery.
          </p>
        </motion.div>
        <Link
          href="/solutions/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
        >
          View all solutions
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {[first, second].map((capability, index) => (
          <Link
            key={capability.id}
            href={capability.href}
            className={cn(
              "group relative min-h-[22rem] overflow-hidden rounded-[1.5rem] lg:col-span-6",
              index === 0 && "lg:min-h-[26rem]",
            )}
          >
            <Image
              src={capability.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                {capability.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                {capability.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                Explore
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}

        {rest.map((capability) => (
          <Link
            key={capability.id}
            href={capability.href}
            className="group relative min-h-[18rem] overflow-hidden rounded-[1.5rem] lg:col-span-4"
          >
            <Image
              src={capability.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <h3 className="font-heading text-xl font-semibold text-white">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {capability.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
