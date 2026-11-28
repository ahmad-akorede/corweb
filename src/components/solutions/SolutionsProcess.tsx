"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsProcess() {
  const reduceMotion = useReducedMotion();
  const { process } = solutionsPage;

  return (
    <Section id="process" tone="default" className="overflow-hidden lg:py-28">
      <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <p className="text-eyebrow mb-5 text-accent">{process.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[16ch]">
            {process.headline}
          </h2>
        </motion.div>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-body max-w-md text-muted lg:col-span-5 lg:justify-self-end lg:text-right"
        >
          {process.description}
        </motion.p>
      </div>

      {/* Desktop horizontal workflow */}
      <div className="relative hidden lg:block">
        <div
          aria-hidden="true"
          className="absolute top-[2.75rem] right-8 left-8 h-px bg-border"
        />
        <motion.div
          aria-hidden="true"
          className="absolute top-[2.75rem] left-8 h-px bg-accent"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left", width: "calc(100% - 4rem)" }}
        />

        <ol className="grid grid-cols-5 gap-6">
          {process.stages.map((stage, index) => (
            <motion.li
              key={stage.number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative pt-2"
            >
              <div className="relative z-10 mb-8 flex h-10 w-10 items-center justify-center border border-accent/40 bg-white transition-colors group-hover:border-accent group-hover:bg-accent">
                <span className="font-heading text-xs font-medium text-accent transition-colors group-hover:text-white">
                  {stage.number}
                </span>
              </div>
              <h3 className="font-heading text-card-title text-navy">
                {stage.title}
              </h3>
              <p className="text-body mt-3 text-sm text-muted">
                {stage.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet stacked workflow */}
      <ol className="relative space-y-0 lg:hidden">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-4 w-px bg-border"
        />
        {process.stages.map((stage, index) => (
          <motion.li
            key={stage.number}
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="relative grid grid-cols-[2rem_1fr] gap-5 py-6"
          >
            <span className="relative z-10 mt-1 flex h-8 w-8 items-center justify-center border border-accent/40 bg-white">
              <span className="font-heading text-[10px] font-medium text-accent">
                {stage.number}
              </span>
            </span>
            <div>
              <h3 className="font-heading text-card-title text-navy">
                {stage.title}
              </h3>
              <p className="text-body mt-2 text-muted">{stage.description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
