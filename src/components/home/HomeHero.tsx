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
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <Image
        src={media.hero}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/40" />

      <Container className="relative grid items-center gap-10 py-24 sm:py-28 lg:grid-cols-12 lg:gap-6 lg:py-32 xl:py-36">
        <div className="lg:col-span-5 xl:col-span-5">
          <motion.p
            {...reveal(0)}
            className="font-heading text-supporting mb-5 text-white/80"
          >
            {company.supportingHeadline}
          </motion.p>

          <motion.h1
            id="home-hero-heading"
            {...reveal(0.06)}
            className="font-heading text-hero max-w-[11ch] text-white sm:max-w-[14ch]"
          >
            {company.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.12)}
            className="text-body mt-6 max-w-md text-white/70"
          >
            {company.supportingStatement}
          </motion.p>

          <motion.div
            {...reveal(0.18)}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/solutions/" variant="secondary" size="lg">
              Explore our capabilities
            </Button>
            <Button
              href="/contact/"
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              Let&apos;s talk
            </Button>
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.22)}
          className="relative lg:col-span-7 xl:col-span-7"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
          <motion.div
            className="relative mx-auto w-full max-w-[36rem] origin-top lg:ml-auto lg:max-w-none"
            style={{ transformOrigin: "50% 0%" }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, 14, 0],
                    rotate: [-1.6, 1.6, -1.6],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.4,
                  }
            }
          >
            <Image
              src={media.heroOverlay}
              alt="Intelligent systems in healthcare — Cordova technology concept"
              width={1024}
              height={749}
              priority
              sizes="(max-width: 1024px) 90vw, 50vw"
              className="relative z-10 h-auto w-full drop-shadow-[0_32px_70px_rgba(0,0,0,0.55)]"
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
