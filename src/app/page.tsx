import { HomeCapabilities } from "@/components/home/HomeCapabilities";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomeIntroduction } from "@/components/home/HomeIntroduction";
import { HomeProductsShowcase } from "@/components/home/HomeProductsShowcase";
import { HomeWhyCordova } from "@/components/home/HomeWhyCordova";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntroduction />
      <HomeCapabilities />
      <HomeProductsShowcase />
      <HomeIndustries />
      <HomeWhyCordova />
      <HomeCta />
    </>
  );
}
