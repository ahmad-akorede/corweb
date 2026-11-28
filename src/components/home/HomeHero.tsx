"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { media } from "@/data/media";

export function HomeHero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate min-h-[min(92svh,56rem)] overflow-hidden bg-navy text-white"
    >
      <Image
        src={media.hero}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/78 to-navy/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-navy/25"
      />

      <Container className="relative flex min-h-[min(92svh,56rem)] items-center py-28 sm:py-32 lg:py-36">
        <div className="max-w-3xl">
          <motion.p
            {...reveal(0)}
            className="mb-5 text-[11px] font-medium tracking-[0.22em] text-accent uppercase sm:text-xs"
          >
            Technology • Engineering • Innovation
          </motion.p>

          <motion.p
            {...reveal(0.04)}
            className="mb-4 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            {company.shortName}
          </motion.p>

          <motion.h1
            id="home-hero-heading"
            {...reveal(0.08)}
            className="font-heading text-[2.4rem] leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05]"
          >
            {company.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.14)}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {company.supportingStatement}
          </motion.p>

          <motion.div
            {...reveal(0.2)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Button href="/solutions/" variant="secondary" size="lg">
              Explore our solutions
            </Button>
            <Button
              href="/contact/"
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              Talk to our team
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
