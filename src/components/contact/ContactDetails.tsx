"use client";

import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactPage } from "@/data/contact";

export function ContactDetails() {
  const reduceMotion = useReducedMotion();
  const { details } = contactPage;

  return (
    <motion.aside
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="h-fit bg-navy p-8 text-white sm:p-10"
    >
      <p className="text-eyebrow text-accent">{details.eyebrow}</p>
      <h2 className="font-heading text-product mt-4 text-white">
        {details.headline}
      </h2>

      <ul className="mt-10 space-y-8">
        <li className="flex gap-4">
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
              Email
            </p>
            <a
              href={`mailto:${details.email}`}
              className="mt-1 block text-base text-white transition-colors hover:text-accent"
            >
              {details.email}
            </a>
          </div>
        </li>

        <li className="flex gap-4">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
              Phone
            </p>
            <a
              href={`tel:${details.phone.replace(/\s/g, "")}`}
              className="mt-1 block text-base text-white transition-colors hover:text-accent"
            >
              {details.phone}
            </a>
            <a
              href={`tel:${details.phoneAlt.replace(/\s/g, "")}`}
              className="mt-1 block text-sm text-white/60 transition-colors hover:text-accent"
            >
              {details.phoneAlt}
            </a>
          </div>
        </li>

        <li className="flex gap-4">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
              Hours
            </p>
            <p className="mt-1 text-base text-white/80">{details.hours}</p>
          </div>
        </li>

        {details.locations.map((location) => (
          <li key={location.city} className="flex gap-4">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden
            />
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">
                {location.city}
              </p>
              <p className="mt-1 text-base leading-relaxed text-white/80">
                {location.address}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}
