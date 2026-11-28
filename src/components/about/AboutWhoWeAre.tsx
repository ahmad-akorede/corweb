"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/data/about";
import { media } from "@/data/media";

export function AboutWhoWeAre() {
  const reduceMotion = useReducedMotion();
  const { whoWeAre } = aboutPage;

  return (
    <Section id="who-we-are" tone="default" className="overflow-hidden lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <p className="text-eyebrow mb-5 text-accent">{whoWeAre.eyebrow}</p>
          <h2
            id="about-who-heading"
            className="font-heading text-display max-w-[14ch]"
          >
            {whoWeAre.headline}
          </h2>
          <div className="mt-8 space-y-5">
            {whoWeAre.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body max-w-md text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="relative lg:col-span-7"
        >
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            <div className="relative col-span-7 aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
              <Image
                src={media.capabilities["financial-technology"]}
                alt="Financial technology infrastructure in practice"
                fill
                sizes="(max-width: 1024px) 58vw, 32vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <div className="relative flex-1 overflow-hidden">
                <Image
                  src={media.capabilities["api-integration"]}
                  alt="Systems connectivity and integration"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-navy px-5 py-6 text-white sm:px-6 sm:py-8">
                <p className="font-heading text-supporting text-white">
                  Engineering with industry context.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  Finance. Enterprise. Commerce. Healthcare. Mobility.
                </p>
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-3 -left-3 hidden h-16 w-16 border border-accent/40 lg:block"
          />
        </motion.div>
      </div>
    </Section>
  );
}
