import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

type SectionTone = "default" | "surface" | "navy" | "primary";

const toneClasses: Record<SectionTone, string> = {
  default: "bg-white text-navy",
  surface: "bg-surface text-navy",
  navy: "bg-navy text-white",
  primary: "bg-primary text-white",
};

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  tone?: SectionTone;
  as?: "section" | "div" | "header" | "footer";
}

export function Section({
  children,
  id,
  className,
  containerClassName,
  tone = "default",
  as: Component = "section",
}: SectionProps) {
  return (
    <Component id={id} className={cn("py-16 sm:py-20 lg:py-24", toneClasses[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </Component>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-sm font-medium tracking-[0.08em] uppercase",
            light ? "text-white/70" : "text-accent",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-white/80" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
