import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

interface PlaceholderPageProps {
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
}

export function PlaceholderPage({
  title,
  description,
  eyebrow,
  children,
}: PlaceholderPageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <>
            <Button href="/contact/">Contact us</Button>
            <Button href="/products/" variant="outline">
              Browse products
            </Button>
          </>
        }
      />
      <Section>
        {children ?? (
          <div className="max-w-2xl">
            <p className="text-base leading-relaxed text-muted">
              This section is prepared for detailed content in a later
              implementation pass. Navigation, layout and shared components are
              already in place.
            </p>
          </div>
        )}
      </Section>
    </>
  );
}
