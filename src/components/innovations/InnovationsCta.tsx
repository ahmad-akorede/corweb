"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { innovationsPage } from "@/data/innovationsPage";

export function InnovationsCta() {
  const reduceMotion = useReducedMotion();
  const { cta } = innovationsPage;

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <Container className="relative py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-heading text-[clamp(2.4rem,1.5rem+3vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
            {cta.headline}
          </h2>
          <p className="text-body mx-auto mt-6 max-w-xl text-white/55">
            {cta.description}
          </p>
          <div className="mt-10">
            <Button href={cta.primaryCta.href} variant="secondary" size="lg">
              {cta.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
