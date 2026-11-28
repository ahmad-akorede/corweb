"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { solutionsPage } from "@/data/solutionsPage";
import { cn } from "@/lib/cn";

export function SolutionsCapabilities() {
  const reduceMotion = useReducedMotion();
  const { capabilities } = solutionsPage;

  return (
    <Section id="capabilities" tone="surface" className="lg:py-28">
      <div className="mb-16 grid gap-6 lg:mb-24 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <p className="text-eyebrow mb-5 text-accent">{capabilities.eyebrow}</p>
          <h2 className="font-heading text-display max-w-[14ch]">
            {capabilities.headline}
          </h2>
        </motion.div>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-body max-w-md text-muted lg:col-span-5 lg:justify-self-end lg:text-right"
        >
          {capabilities.description}
        </motion.p>
      </div>

      <div className="space-y-24 lg:space-y-32">
        {capabilities.items.map((item, index) => {
          const reverse = index % 2 === 1;

          return (
            <motion.article
              key={item.id}
              id={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={cn(
                  "lg:col-span-6",
                  reverse ? "lg:order-2" : "lg:order-1",
                )}
              >
                <div className="flex items-center gap-4">
                  <span className="font-heading text-5xl font-light tracking-tight text-accent/60 sm:text-6xl">
                    {item.number}
                  </span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <p className="text-eyebrow mt-6 text-muted">{item.name}</p>
                <h3 className="font-heading text-product mt-3 max-w-[15ch] text-navy">
                  {item.headline}
                </h3>
                <p className="text-body mt-4 max-w-lg text-muted">
                  {item.description}
                </p>

                <div className="mt-8">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-navy/45 uppercase">
                    What we deliver
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-1">
                    {item.deliverables.map((deliverable, dIndex) => (
                      <motion.li
                        key={deliverable}
                        initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                        whileInView={
                          reduceMotion ? undefined : { opacity: 1, x: 0 }
                        }
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.05 + dIndex * 0.04,
                        }}
                        className="group/item flex items-center gap-3 border border-transparent bg-white px-3.5 py-3 transition-colors hover:border-accent/25"
                      >
                        <span className="font-heading text-[11px] tracking-[0.12em] text-accent/70">
                          {String(dIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-snug text-navy/80">
                          {deliverable}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className={cn(
                  "relative lg:col-span-6",
                  reverse ? "lg:order-1" : "lg:order-2",
                )}
              >
                <div className="group relative aspect-[5/4] overflow-hidden bg-navy">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                      backgroundSize: "48px 48px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-5 border border-white/0 transition-colors duration-500 group-hover:border-white/25"
                  />
                  <div className="absolute right-0 bottom-0 left-0 p-7 sm:p-8">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                      Capability {item.number}
                    </p>
                    <p className="font-heading mt-2 text-xl tracking-tight text-white sm:text-2xl">
                      {item.name}
                    </p>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -z-10 hidden h-28 w-28 border border-accent/40 transition-transform duration-500 lg:block",
                    reverse ? "-top-5 -left-5" : "-right-5 -bottom-5",
                  )}
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
