"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { media } from "@/data/media";
import { valueProps } from "@/data/valueProps";

export function HomeWhyCordova() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="why-cordova" tone="default" className="overflow-hidden">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.16em] text-accent uppercase">
            Why Cordova
          </p>
          <h2 className="font-heading max-w-md text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            A partnership approach to technology
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            We engineer software and infrastructure with a clear view of the
            business outcomes they need to support — practical, durable and
            designed for long-term use.
          </p>

          <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-2xl lg:block">
            <Image
              src={media.about.engineering}
              alt="Cordova engineering collaboration"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {valueProps.map((item, index) => (
            <motion.article
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="rounded-2xl bg-surface p-6 sm:p-7"
            >
              <p className="font-heading text-sm font-semibold text-accent">
                0{index + 1}
              </p>
              <h3 className="font-heading mt-3 text-xl font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
