"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { innovationsPage } from "@/data/innovationsPage";

export function InnovationsPhilosophy() {
  const reduceMotion = useReducedMotion();
  const { philosophy } = innovationsPage;

  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container className="max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[9px] tracking-[0.35em] text-accent uppercase">
              {philosophy.eyebrow}
            </p>
            <h2 className="font-heading mt-6 text-4xl font-semibold leading-none tracking-[-0.05em] text-navy md:text-5xl">
              Ideas are only
              <br />
              the beginning.
            </h2>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            <p className="font-heading max-w-5xl text-3xl leading-[1.15] tracking-[-0.035em] text-navy md:text-5xl">
              {philosophy.statementLead}{" "}
              <span className="text-navy/30">{philosophy.statementTrail}</span>
            </p>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted">
              {philosophy.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-16 grid gap-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {philosophy.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-4xl font-semibold tracking-tight text-navy md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] tracking-[0.18em] text-muted uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
