"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/data/about";

export function AboutApproach() {
  const reduceMotion = useReducedMotion();
  const { approach } = aboutPage;

  return (
    <Section id="how-we-think" tone="surface" className="lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
        >
          <p className="text-eyebrow mb-5 text-accent">{approach.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {approach.headline}
          </h2>
          <p className="text-body mt-6 max-w-md text-muted">
            {approach.description}
          </p>
        </motion.div>

        <div className="lg:col-span-7">
          <ol className="space-y-0">
            {approach.principles.map((principle, index) => (
              <motion.li
                key={principle.number}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="grid gap-4 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr] sm:gap-8 lg:py-10"
              >
                <span className="font-heading text-3xl font-light tracking-tight text-accent/80 sm:text-4xl">
                  {principle.number}
                </span>
                <div>
                  <h3 className="font-heading text-card-title text-navy">
                    {principle.title}
                  </h3>
                  <p className="text-body mt-3 max-w-lg text-muted">
                    {principle.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
