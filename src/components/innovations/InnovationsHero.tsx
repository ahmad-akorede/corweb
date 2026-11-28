"use client";

import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { innovationsPage } from "@/data/innovationsPage";

export function InnovationsHero() {
  const reduceMotion = useReducedMotion();
  const { hero } = innovationsPage;

  return (
    <section
      aria-labelledby="innovations-hero-heading"
      className="relative isolate min-h-[78vh] overflow-hidden bg-navy text-white lg:min-h-[88vh]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <Container className="relative flex min-h-[78vh] flex-col justify-between py-20 sm:py-24 lg:min-h-[88vh] lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <div className="mb-10 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-[10px] font-medium tracking-[0.28em] text-white/55 uppercase">
              {hero.eyebrow}
            </p>
          </div>

          <h1
            id="innovations-hero-heading"
            className="font-heading text-[clamp(3rem,2rem+6vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]"
          >
            <span className="text-white">{hero.headlineLead}</span>
            <br />
            <span className="text-white/30">{hero.headlineTrail}</span>
          </h1>

          <p className="text-body mt-8 max-w-xl text-white/55">
            {hero.description}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[10px] tracking-[0.28em] text-white/40 uppercase">
            {hero.metaLeft}
          </p>
          <a
            href="#catalogue"
            className="group inline-flex items-center gap-3 text-[10px] tracking-[0.28em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <span className="text-accent">✦</span>
            {hero.metaRight}
            <span className="hidden h-px w-16 bg-white/20 sm:block" />
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
