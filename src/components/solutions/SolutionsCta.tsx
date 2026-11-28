"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsCta() {
  const reduceMotion = useReducedMotion();
  const { cta } = solutionsPage;

  return (
    <section
      id="solutions-cta"
      aria-labelledby="solutions-cta-heading"
      className="relative overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-0 select-none font-heading text-[clamp(8rem,20vw,16rem)] font-bold leading-none tracking-[-0.08em] text-white/[0.04]"
      >
        ?
      </div>

      <Container className="relative py-20 sm:py-24 lg:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-accent" />
              <p className="text-eyebrow text-accent">Next step</p>
            </div>
            <h2
              id="solutions-cta-heading"
              className="font-heading text-display max-w-[14ch] text-white"
            >
              {cta.headline}
            </h2>
            <p className="text-body mt-5 max-w-lg text-white/65">
              {cta.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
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
