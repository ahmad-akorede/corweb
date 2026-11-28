import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on software engineering, financial technology and digital transformation from Cordova.",
};

export default function InsightsPage() {
  return (
    <PlaceholderPage
      eyebrow="Insights"
      title="Perspectives on technology and progress"
      description="Articles and insights will live here once editorial content is ready for publication."
    />
  );
}
