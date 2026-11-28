import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/content/PlaceholderPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Cordova Business Solution Limited to discuss software engineering, financial technology and digital solutions.",
};

export default function ContactPage() {
  return (
    <PlaceholderPage
      eyebrow="Contact"
      title="Start a conversation with Cordova"
      description="Share your software, infrastructure or digital transformation priorities and our team will follow up."
    >
      <div className="max-w-2xl">
        <p className="text-base leading-relaxed text-muted">
          A contact form and verified company contact details will be added in a
          later implementation pass. This route is ready as the destination for
          primary calls to action across the site.
        </p>
      </div>
    </PlaceholderPage>
  );
}
