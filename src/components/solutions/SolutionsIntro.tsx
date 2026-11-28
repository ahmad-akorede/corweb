"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsIntro() {
  const reduceMotion = useReducedMotion();
  const { intro, capabilities } = solutionsPage;

  return (
    <Section id="what-we-do" tone="default" className="lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="text-eyebrow mb-5 text-accent">{intro.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {intro.headline}
          </h2>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="space-y-5 lg:col-span-6 lg:col-start-7"
        >
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body max-w-xl text-muted">
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-16 border-t border-border pt-10 lg:mt-20"
      >
        <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
          Jump to a capability
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-4 border border-transparent bg-surface px-4 py-4 transition-colors hover:border-accent/30 hover:bg-white"
            >
              <span className="font-heading text-xl font-light text-accent/70 transition-colors group-hover:text-accent">
                {item.number}
              </span>
              <span className="font-heading text-sm font-medium tracking-tight text-navy transition-colors group-hover:text-primary">
                {item.name}
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
