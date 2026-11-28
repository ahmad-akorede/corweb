"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { contactPage } from "@/data/contact";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const reduceMotion = useReducedMotion();
  const { form } = contactPage;
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const data = new FormData(formElement);

    setStatus("submitting");

    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => {
        body.append(key, String(value));
      });

      const response = await fetch("/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      formElement.reset();
      setStatus("success");
    } catch {
      // Fallback for local/static environments without Netlify Forms
      const name = String(data.get("name") ?? "");
      const email = String(data.get("email") ?? "");
      const organisation = String(data.get("organisation") ?? "");
      const message = String(data.get("message") ?? "");
      const subject = encodeURIComponent(`Cordova enquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation}\n\n${message}`,
      );
      window.location.href = `mailto:info@cordova.com.ng?subject=${subject}&body=${body}`;
      setStatus("success");
    }
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: 0.05 }}
    >
      <p className="text-eyebrow text-accent">{form.eyebrow}</p>
      <h2 className="font-heading text-product mt-4 text-navy">{form.headline}</h2>
      <p className="text-body mt-3 max-w-lg text-muted">{form.description}</p>

      {status === "success" ? (
        <div
          role="status"
          className="mt-10 border border-accent/25 bg-surface px-6 py-8"
        >
          <p className="font-heading text-card-title text-navy">Message sent</p>
          <p className="text-body mt-2 text-muted">{form.successMessage}</p>
          <button
            type="button"
            className="mt-6 text-sm font-medium text-primary transition-colors hover:text-accent"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          name="contact"
          method="POST"
          action="/contact/"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="mt-10 space-y-5"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                Name
              </span>
              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                className="mt-2 w-full border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-accent"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                Email
              </span>
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                className="mt-2 w-full border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-accent"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
              Organisation
            </span>
            <input
              name="organisation"
              type="text"
              autoComplete="organization"
              className="mt-2 w-full border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-accent"
            />
          </label>

          <label className="block">
            <span className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
              Message
            </span>
            <textarea
              required
              name="message"
              rows={6}
              className="mt-2 w-full resize-y border border-border bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-accent"
            />
          </label>

          <Button
            type="submit"
            size="lg"
            disabled={status === "submitting"}
            className="w-full sm:w-auto"
          >
            {status === "submitting" ? "Sending…" : "Send message"}
          </Button>
        </form>
      )}
    </motion.div>
  );
}
