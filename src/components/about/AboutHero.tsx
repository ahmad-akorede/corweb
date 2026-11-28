"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { aboutPage } from "@/data/about";
import { media } from "@/data/media";

export function AboutHero() {
  const reduceMotion = useReducedMotion();
  const { hero } = aboutPage;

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
      aria-labelledby="about-hero-heading"
      className="relative isolate overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16,24,40,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,24,40,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 select-none font-heading text-[clamp(8rem,22vw,18rem)] font-bold leading-none tracking-[-0.08em] text-navy/[0.04]"
      >
        C
      </div>

      <Container className="relative grid items-end gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28 xl:py-32">
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.div {...reveal(0)} className="mb-7 flex items-center gap-4">
            <span className="h-px w-10 bg-navy" />
            <p className="text-eyebrow text-accent">{hero.eyebrow}</p>
          </motion.div>

          <motion.h1
            id="about-hero-heading"
            {...reveal(0.06)}
            className="font-heading text-hero max-w-[16ch] text-navy"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.12)}
            className="text-body mt-7 max-w-xl text-muted"
          >
            {hero.description}
          </motion.p>

          <motion.div
            {...reveal(0.18)}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.16)}
          className="relative lg:col-span-5 xl:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden lg:ml-auto lg:max-w-none">
            <Image
              src={media.capabilities["software-engineering"]}
              alt="Precision engineering and systems design"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 38vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-navy/10" />

            <div
              aria-hidden="true"
              className="absolute inset-4 border border-white/25"
            />
            <div
              aria-hidden="true"
              className="absolute top-8 right-8 left-8 flex items-center justify-between"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-[10px] font-medium tracking-[0.2em] text-white/70 uppercase">
                Systems · Precision
              </span>
            </div>

            <div className="absolute right-6 bottom-6 left-6">
              <p className="font-heading text-supporting text-white">
                Software. Infrastructure. Platforms.
              </p>
              <p className="mt-2 text-sm text-white/65">
                Engineered for organisations that need systems that endure.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 hidden h-24 w-24 border border-accent/40 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute -top-3 -right-3 hidden h-16 w-16 border border-navy/15 lg:block"
          />
        </motion.div>
      </Container>
    </section>
  );
}
