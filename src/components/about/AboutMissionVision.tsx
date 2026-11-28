"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { aboutPage } from "@/data/about";

export function AboutMissionVision() {
  const reduceMotion = useReducedMotion();
  const { missionVision } = aboutPage;

  return (
    <section
      id="mission-vision"
      aria-labelledby="about-mission-heading"
      className="relative overflow-hidden bg-navy text-white"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-64 w-64 bg-accent/20 blur-3xl"
      />

      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-eyebrow text-accent">
              {missionVision.mission.label}
            </p>
            <h2
              id="about-mission-heading"
              className="font-heading mt-6 text-[clamp(1.65rem,1.2rem+1.8vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.03em] text-white"
            >
              {missionVision.mission.statement}
            </h2>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="border-t border-white/15 pt-16 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 xl:pl-16"
          >
            <p className="text-eyebrow text-white/45">
              {missionVision.vision.label}
            </p>
            <p className="font-heading mt-6 text-[clamp(1.45rem,1.1rem+1.4vw,2.15rem)] font-medium leading-[1.2] tracking-[-0.03em] text-white/75">
              {missionVision.vision.statement}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
