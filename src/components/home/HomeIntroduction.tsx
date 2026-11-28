"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { media } from "@/data/media";

export function HomeIntroduction() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="about-cordova" tone="default" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            About Cordova
          </p>
          <h2
            id="home-introduction-heading"
            className="font-heading text-[2.1rem] leading-[1.12] font-semibold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            Technology built around real business challenges.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              Cordova Business Solution Limited is a technology company focused
              on engineering software, building financial technology
              infrastructure and delivering digital solutions that help
              organisations operate more efficiently.
            </p>
            <p>
              We combine technical expertise with an understanding of real
              business needs to create technology that is practical, scalable
              and built for impact.
            </p>
          </div>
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
          transition={{ duration: 0.55, delay: 0.08 }}
          className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:mt-10">
            <Image
              src={media.about.team}
              alt="Cordova team collaborating in a technology workspace"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={media.about.engineering}
              alt="Engineers working through software delivery and planning"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
