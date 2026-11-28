"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SolutionsSystemsVisual } from "@/components/solutions/SolutionsSystemsVisual";
import { solutionsPage } from "@/data/solutionsPage";

export function SolutionsHero() {
  const reduceMotion = useReducedMotion();
  const { hero, capabilities } = solutionsPage;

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
      aria-labelledby="solutions-hero-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 select-none font-heading text-[clamp(10rem,28vw,22rem)] font-bold leading-none tracking-[-0.08em] text-white/[0.03]"
      >
        01
      </div>

      <Container className="relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-8 lg:py-28 xl:py-32">
        <div className="lg:col-span-6 xl:col-span-7">
          <motion.div {...reveal(0)} className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <p className="text-eyebrow text-accent">{hero.eyebrow}</p>
          </motion.div>

          <motion.h1
            id="solutions-hero-heading"
            {...reveal(0.06)}
            className="font-heading text-hero max-w-[13ch] text-white"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.12)}
            className="text-body mt-7 max-w-lg text-white/65"
          >
            {hero.description}
          </motion.p>

          <motion.div
            {...reveal(0.18)}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={hero.primaryCta.href} variant="secondary" size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.div
            {...reveal(0.28)}
            className="mt-12 flex flex-wrap gap-2"
          >
            {capabilities.items.slice(0, 4).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/70 uppercase transition-colors hover:border-accent/50 hover:bg-accent/15 hover:text-white"
              >
                {item.number} · {item.name.split(" ").slice(0, 2).join(" ")}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.14)}
          className="relative lg:col-span-6 xl:col-span-5"
        >
          <SolutionsSystemsVisual />
        </motion.div>
      </Container>
    </section>
  );
}
