import type { Metadata } from "next";
import { SolutionsCapabilities } from "@/components/solutions/SolutionsCapabilities";
import { SolutionsCta } from "@/components/solutions/SolutionsCta";
import { SolutionsEcosystem } from "@/components/solutions/SolutionsEcosystem";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsIndustries } from "@/components/solutions/SolutionsIndustries";
import { SolutionsIntro } from "@/components/solutions/SolutionsIntro";
import { SolutionsProcess } from "@/components/solutions/SolutionsProcess";

export const metadata: Metadata = {
  title: "Solutions | Software Engineering & Technology Infrastructure",
  description:
    "Explore Cordova's software engineering, financial technology infrastructure, enterprise software, API integration and digital transformation solutions.",
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionsIntro />
      <SolutionsCapabilities />
      <SolutionsProcess />
      <SolutionsIndustries />
      <SolutionsEcosystem />
      <SolutionsCta />
    </>
  );
}
