"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { aboutPage } from "@/data/about";

export function AboutCta() {
  const reduceMotion = useReducedMotion();
  const { cta } = aboutPage;

  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-heading"
      className="relative overflow-hidden bg-primary text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 100% 0%, rgba(71,120,199,0.35), transparent 55%), radial-gradient(ellipse 40% 50% at 0% 100%, rgba(16,24,40,0.35), transparent 50%)",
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
          <h2
            id="about-cta-heading"
            className="font-heading text-display max-w-[14ch] text-white"
          >
            {cta.headline}
          </h2>
          <p className="text-body mt-5 max-w-lg text-white/70">
            {cta.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={cta.primaryCta.href} variant="secondary" size="lg">
              {cta.primaryCta.label}
            </Button>
            <Button
              href={cta.secondaryCta.href}
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              {cta.secondaryCta.label}
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
