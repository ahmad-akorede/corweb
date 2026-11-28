import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore selected work and delivery themes from Cordova Business Solution Limited.",
};

export default function OurWorkPage() {
  return (
    <PlaceholderPage
      eyebrow="Our Work"
      title="Selected delivery themes and engagements"
      description="Project stories and delivery highlights will be added once approved content is available. No unverified claims are included in this foundation."
    />
  );
}
