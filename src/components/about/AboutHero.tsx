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
          initial: { opacity: 0, y: 22 },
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
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16,24,40,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,24,40,0.055) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <Container className="relative pt-16 sm:pt-20 lg:pt-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div {...reveal(0)} className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-navy" />
              <p className="text-eyebrow text-accent">{hero.eyebrow}</p>
            </motion.div>

            <motion.h1
              id="about-hero-heading"
              {...reveal(0.06)}
              className="font-heading text-hero max-w-[15ch] text-navy"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              {...reveal(0.12)}
              className="text-body mt-8 max-w-lg text-muted"
            >
              {hero.description}
            </motion.p>

            <motion.div
              {...reveal(0.18)}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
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
            {...reveal(0.14)}
            className="relative hidden min-h-[28rem] lg:col-span-5 lg:block xl:min-h-[32rem]"
          >
            {/* Architectural systems panel */}
            <div className="absolute inset-y-0 right-0 w-[92%]">
              <div className="relative h-full overflow-hidden bg-navy">
                <Image
                  src={media.capabilities["software-engineering"]}
                  alt=""
                  fill
                  priority
                  sizes="40vw"
                  className="object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-primary/35 mix-blend-multiply" />

                {/* Geometric infrastructure lines */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 400 560"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <path
                    d="M40 80H360M40 80V480M360 80V200M40 280H220M220 280V480M220 360H360"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                  />
                  <circle cx="40" cy="80" r="3.5" fill="#4778C7" />
                  <circle cx="220" cy="280" r="3.5" fill="#4778C7" />
                  <circle cx="360" cy="200" r="3.5" fill="rgba(255,255,255,0.5)" />
                  <circle cx="360" cy="360" r="3.5" fill="rgba(255,255,255,0.5)" />
                </svg>

                <div className="absolute right-6 bottom-6 left-6">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-white/55 uppercase">
                    Engineering systems
                  </p>
                  <p className="font-heading mt-3 text-xl leading-snug tracking-tight text-white">
                    Software. Infrastructure.
                    <br />
                    Platforms.
                  </p>
                </div>
              </div>

              {/* Offset accent frame */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 h-28 w-28 border border-accent/50"
              />
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-20 w-20 border border-navy/20"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-bleed editorial visual band for tablet/mobile + desktop depth */}
        <motion.div
          {...reveal(0.22)}
          className="relative mt-14 sm:mt-16 lg:mt-20"
        >
          <div className="relative aspect-[21/9] min-h-[12rem] overflow-hidden sm:min-h-[14rem] lg:aspect-[2.6/1]">
            <Image
              src={media.about.engineering}
              alt="Cordova engineering and systems workspace"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-white/55 uppercase">
                  Lagos · Nigeria
                </p>
                <p className="font-heading mt-2 max-w-sm text-lg text-white sm:text-xl">
                  Built for organisations that need systems that endure.
                </p>
              </div>
              <div className="hidden items-center gap-6 text-[11px] tracking-[0.16em] text-white/60 uppercase sm:flex">
                <span>Software</span>
                <span className="h-px w-8 bg-white/30" />
                <span>Fintech</span>
                <span className="h-px w-8 bg-white/30" />
                <span>Enterprise</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>

      <div className="h-10 sm:h-14 lg:h-16" />
    </section>
  );
}
