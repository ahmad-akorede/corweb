"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { media } from "@/data/media";

export function HomeCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact-cta" className="relative isolate overflow-hidden text-white">
      <Image
        src={media.hero}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy/88" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 85% 20%, rgba(71,120,199,0.28), transparent 55%)",
        }}
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-accent uppercase">
            Next conversation
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            Have a business challenge? Let&apos;s engineer the solution.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Tell us about your software, infrastructure or digital transformation
            priorities.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contact/" variant="secondary" size="lg">
              Talk to Cordova
            </Button>
            <Button
              href="/solutions/"
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              Explore our solutions
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
