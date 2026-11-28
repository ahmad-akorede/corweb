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
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <h2
              id="about-cta-heading"
              className="font-heading text-display max-w-[12ch] text-white"
            >
              {cta.headline}
            </h2>
            <p className="text-body mt-5 max-w-lg text-white/70">
              {cta.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch xl:items-end">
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
