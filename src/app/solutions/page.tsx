import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Cordova solutions spanning software engineering, financial technology, enterprise systems and digital transformation.",
};

export default function SolutionsPage() {
  return (
    <PlaceholderPage
      eyebrow="Solutions"
      title="Engineering solutions for complex business needs"
      description="Our solution areas cover software engineering, financial technology, enterprise platforms, digital transformation and systems integration."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {solutions.map((solution) => (
          <li
            key={solution.id}
            id={solution.slug}
            className="scroll-mt-28 border-t border-border pt-5"
          >
            <h2 className="font-heading text-xl font-semibold text-navy">
              {solution.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {solution.summary}
            </p>
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
