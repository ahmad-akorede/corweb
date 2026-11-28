"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { contactPage } from "@/data/contact";

export function ContactHero() {
  const reduceMotion = useReducedMotion();
  const { hero } = contactPage;

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <p className="text-eyebrow text-accent">{hero.eyebrow}</p>
          </div>
          <h1
            id="contact-hero-heading"
            className="font-heading text-hero max-w-[14ch] text-white"
          >
            {hero.headline}
          </h1>
          <p className="text-body mt-7 max-w-xl text-white/65">
            {hero.description}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
