"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/data/about";
import { cn } from "@/lib/cn";

export function AboutValues() {
  const reduceMotion = useReducedMotion();
  const { values } = aboutPage;

  return (
    <Section id="values" tone="default" className="lg:py-28">
      <div className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-8"
        >
          <p className="text-eyebrow mb-5 text-accent">{values.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[13ch]">
            {values.headline}
          </h2>
        </motion.div>
      </div>

      <ul>
        {values.items.map((value, index) => (
          <motion.li
            key={value.title}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className={cn(
              "grid gap-4 border-t border-border py-10 sm:grid-cols-12 sm:items-baseline sm:gap-10 lg:py-12",
              index === values.items.length - 1 && "border-b",
            )}
          >
            <span className="font-heading text-sm tracking-[0.2em] text-accent/70 sm:col-span-2">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3
              className={cn(
                "font-heading text-product text-navy sm:col-span-4",
                index % 2 === 1 && "lg:translate-x-4",
              )}
            >
              {value.title}
            </h3>
            <p className="text-body max-w-md text-muted sm:col-span-6 lg:max-w-lg">
              {value.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
