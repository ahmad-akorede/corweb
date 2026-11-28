"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/data/about";

export function AboutValues() {
  const reduceMotion = useReducedMotion();
  const { values } = aboutPage;

  return (
    <Section id="values" tone="default" className="lg:py-28">
      <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-8"
        >
          <p className="text-eyebrow mb-5 text-accent">{values.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {values.headline}
          </h2>
        </motion.div>
      </div>

      <ul className="border-t border-border">
        {values.items.map((value, index) => (
          <motion.li
            key={value.title}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className="group grid gap-3 border-b border-border py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 lg:py-10"
          >
            <span className="font-heading text-xs tracking-[0.18em] text-muted uppercase sm:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-product text-navy transition-colors group-hover:text-primary sm:col-span-4">
              {value.title}
            </h3>
            <p className="text-body max-w-xl text-muted sm:col-span-7">
              {value.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
