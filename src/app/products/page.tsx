import type { Metadata } from "next";
import { InnovationsCta } from "@/components/innovations/InnovationsCta";
import { InnovationsHero } from "@/components/innovations/InnovationsHero";
import { InnovationsList } from "@/components/innovations/InnovationsList";
import { InnovationsPhilosophy } from "@/components/innovations/InnovationsPhilosophy";

export const metadata: Metadata = {
  title: "Innovations",
  description:
    "Explore Cordova innovations — PRIMAX, ANDALA, U-Journal, Medovah and TAROVA — purpose-built platforms across finance, education, enterprise, commerce and mobility.",
};

export default function ProductsPage() {
  return (
    <>
      <InnovationsHero />
      <InnovationsPhilosophy />
      <InnovationsList />
      <InnovationsCta />
    </>
  );
}
