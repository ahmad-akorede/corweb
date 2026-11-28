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
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <Container className="relative py-24 sm:py-28 lg:py-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-accent" />
            <p className="text-eyebrow text-accent">
              {missionVision.mission.label}
            </p>
          </div>
          <h2
            id="about-mission-heading"
            className="font-heading mt-8 text-[clamp(1.85rem,1.2rem+2.4vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.035em] text-white"
          >
            {missionVision.mission.statement}
          </h2>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-20 max-w-4xl border-t border-white/15 pt-16 lg:ml-auto lg:mt-28 lg:pt-20"
        >
          <p className="text-eyebrow text-white/40">
            {missionVision.vision.label}
          </p>
          <p className="font-heading mt-7 text-[clamp(1.45rem,1.05rem+1.6vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.03em] text-white/70">
            {missionVision.vision.statement}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
