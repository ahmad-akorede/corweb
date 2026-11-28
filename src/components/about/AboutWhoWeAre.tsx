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
    <Section
      id="who-we-are"
      tone="default"
      className="overflow-hidden lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src={media.about.engineering}
                alt="Engineering workspace and systems planning"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-4 -bottom-4 hidden w-[55%] overflow-hidden border border-border bg-white p-1 sm:block lg:-right-8">
              <div className="relative aspect-[4/3]">
                <Image
                  src={media.capabilities["api-integration"]}
                  alt="Connected systems and integration architecture"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-1 bg-accent"
            />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <p className="text-eyebrow mb-5 text-accent">{whoWeAre.eyebrow}</p>
          <h2
            id="about-who-heading"
            className="font-heading text-display max-w-[16ch]"
          >
            {whoWeAre.headline}
          </h2>
          <div className="mt-8 space-y-5">
            {whoWeAre.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body max-w-xl text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
