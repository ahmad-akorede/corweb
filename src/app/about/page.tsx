import type { Metadata } from "next";
import { AboutApproach } from "@/components/about/AboutApproach";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutEcosystem } from "@/components/about/AboutEcosystem";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutMissionVision } from "@/components/about/AboutMissionVision";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutWhoWeAre } from "@/components/about/AboutWhoWeAre";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cordova Business Solution Limited — a Nigerian technology company engineering software, financial infrastructure and digital solutions.",
  openGraph: {
    title: `About | ${company.shortName}`,
    description:
      "Technology is only powerful when it moves people and businesses forward.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutWhoWeAre />
      <AboutApproach />
      <AboutMissionVision />
      <AboutValues />
      <AboutEcosystem />
      <AboutCta />
    </>
  );
}
