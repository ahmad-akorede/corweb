import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cordova Business Solution Limited, a Nigerian technology and software engineering company.",
};

export default function AboutPage() {
  return (
    <PlaceholderPage
      eyebrow="About"
      title="Building technology with enterprise discipline"
      description="Cordova Business Solution Limited is a Nigerian technology company focused on software engineering, financial technology infrastructure and digital solutions that help organisations move forward."
    />
  );
}
