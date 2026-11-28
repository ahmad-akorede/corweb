"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { company } from "@/data/company";
import { media } from "@/data/media";

export function HomeIntroduction() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="about-cordova"
      tone="default"
      className="overflow-hidden lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="text-eyebrow mb-5 text-accent">
            {company.about.eyebrow}
          </p>
          <h2
            id="home-introduction-heading"
            className="font-heading text-display max-w-[12ch]"
          >
            {company.about.headline}
          </h2>
          <p className="text-body mt-6 max-w-md text-muted">
            {company.about.description}
          </p>
          <div className="mt-8">
            <Button href="/about/" size="lg">
              Discover Cordova
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="relative lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image
                src={media.about.team}
                alt="Cordova team collaborating"
                fill
                sizes="(max-width: 768px) 100vw, 35vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] sm:mt-10">
                <Image
                  src={media.about.engineering}
                  alt="Engineering and planning session"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="rounded-[1.5rem] bg-navy px-6 py-7 text-white">
                <p className="font-heading text-supporting text-white/90">
                  Software. Infrastructure. Platforms.
                </p>
                <p className="text-body mt-3 text-white/55">
                  Built for organisations that need systems that endure.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
