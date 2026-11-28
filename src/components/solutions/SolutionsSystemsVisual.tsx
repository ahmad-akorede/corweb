"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { media } from "@/data/media";

const layers = [
  { label: "Experience", y: "12%", delay: 0.15 },
  { label: "Applications", y: "32%", delay: 0.25 },
  { label: "Services", y: "52%", delay: 0.35 },
  { label: "Infrastructure", y: "72%", delay: 0.45 },
] as const;

export function SolutionsSystemsVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-md lg:ml-auto lg:max-w-none">
      <div className="absolute inset-0 overflow-hidden bg-primary">
        <Image
          src={media.capabilities["api-integration"]}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 40vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/80 to-primary/90" />
      </div>

      {/* Animated connection lattice */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 480"
        fill="none"
      >
        <motion.path
          d="M60 90H340M60 180H340M60 270H340M60 360H340M100 50V420M200 50V420M300 50V420"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <motion.path
          d="M100 90L200 180L300 270M300 90L200 180L100 270M100 270L200 360L300 360"
          stroke="rgba(71,120,199,0.55)"
          strokeWidth="1.5"
          initial={reduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: "easeOut" }}
        />
        {[
          [100, 90],
          [200, 180],
          [300, 270],
          [300, 90],
          [100, 270],
          [200, 360],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4.5"
            fill={i % 2 === 0 ? "#4778C7" : "rgba(255,255,255,0.7)"}
            initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
            animate={
              reduceMotion
                ? { scale: 1, opacity: 1 }
                : {
                    scale: [1, 1.35, 1],
                    opacity: 1,
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.3 }
                : {
                    scale: {
                      duration: 2.8,
                      repeat: Infinity,
                      delay: 0.8 + i * 0.2,
                      ease: "easeInOut",
                    },
                    opacity: { duration: 0.4, delay: 0.5 + i * 0.08 },
                  }
            }
          />
        ))}
      </svg>

      {/* Floating architecture layers */}
      {layers.map((layer) => (
        <motion.div
          key={layer.label}
          className="absolute right-[8%] left-[8%] flex items-center justify-between border border-white/15 bg-white/8 px-4 py-3 backdrop-blur-sm"
          style={{ top: layer.y }}
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={
            reduceMotion
              ? { opacity: 1, x: 0 }
              : { opacity: 1, x: [0, 4, 0] }
          }
          transition={
            reduceMotion
              ? { duration: 0.4, delay: layer.delay }
              : {
                  opacity: { duration: 0.45, delay: layer.delay },
                  x: {
                    duration: 5 + layer.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1 + layer.delay,
                  },
                }
          }
        >
          <span className="text-[11px] font-medium tracking-[0.14em] text-white/85 uppercase">
            {layer.label}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </motion.div>
      ))}

      <div className="absolute right-5 bottom-5 left-5 border border-white/15 bg-navy/70 px-4 py-4 backdrop-blur-md">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">
          Connected systems
        </p>
        <p className="font-heading mt-1.5 text-base text-white">
          Designed to work together.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="absolute -top-3 -left-3 h-16 w-16 border border-accent/45"
      />
      <div
        aria-hidden="true"
        className="absolute -right-3 -bottom-3 h-20 w-20 border border-white/15"
      />
    </div>
  );
}
