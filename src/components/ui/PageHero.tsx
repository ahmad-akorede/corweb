import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHero({
  title,
  description,
  eyebrow,
  actions,
  className,
}: PageHeroProps) {
  return (
    <Section
      tone="surface"
      className={cn("border-b border-border pt-28 sm:pt-32", className)}
      containerClassName="max-w-4xl"
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium tracking-[0.08em] text-accent uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
    </Section>
  );
}
