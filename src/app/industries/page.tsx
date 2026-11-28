import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "See how Cordova applies technology expertise across industries and organisational contexts.",
};

export default function IndustriesPage() {
  return (
    <PlaceholderPage
      eyebrow="Industries"
      title="Technology applications across industry contexts"
      description="Industry-specific narratives and case framing will be developed in a later content pass."
    />
  );
}
