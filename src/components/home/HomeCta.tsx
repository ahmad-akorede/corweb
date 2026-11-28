"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

export function HomeCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact-cta" className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 70% at 100% 0%, rgba(71,120,199,0.35), transparent 55%), radial-gradient(ellipse 40% 50% at 0% 100%, rgba(16,24,40,0.35), transparent 50%)",
        }}
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="text-eyebrow mb-5 text-white/60">{company.cta.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch] text-white">
            {company.cta.headline}
          </h2>
          <p className="text-body mt-5 max-w-lg text-white/70">
            {company.cta.description}
          </p>
          <div className="mt-9">
            <Button href="/contact/" variant="secondary" size="lg">
              Start a conversation
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
