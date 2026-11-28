"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { company } from "@/data/company";
import { valueProps } from "@/data/valueProps";

export function HomeWhyCordova() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="why-cordova" tone="default" className="lg:py-28">
      <div className="mb-12 max-w-3xl lg:mb-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-eyebrow mb-4 text-accent">
            {company.whyIntro.eyebrow}
          </p>
          <h2 className="font-heading text-display max-w-[16ch]">
            {company.whyIntro.headline}
          </h2>
        </motion.div>
      </div>

      <div className="grid gap-px overflow-hidden rounded-[1.5rem] bg-border sm:grid-cols-2">
        {valueProps.map((item, index) => (
          <motion.article
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className="bg-white p-7 sm:p-9 lg:p-10"
          >
            <p className="font-heading text-sm font-semibold tracking-[0.08em] text-accent">
              0{index + 1}
            </p>
            <h3 className="font-heading text-card-title mt-5 text-navy">
              {item.title}
            </h3>
            <p className="text-body mt-3 max-w-xs text-muted">{item.summary}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
