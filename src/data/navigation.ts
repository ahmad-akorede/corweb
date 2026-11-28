import { productCategories, products } from "@/data/products";

export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

/**
 * Editorial nav naming — distinctive, still scannable.
 * Home → Overview
 * About → Our Story
 * Solutions → Capabilities
 * Products → Platforms
 * Industries → Sectors
 * Our Work → Selected Work
 * Insights → Perspectives
 * Contact → Connect
 */
export const mainNavigation: NavItem[] = [
  { label: "Overview", href: "/" },
  { label: "Our Story", href: "/about/" },
  { label: "Capabilities", href: "/solutions/" },
  {
    label: "Platforms",
    href: "/products/",
    children: productCategories.map((category) => ({
      label: category.label,
      href: `/products/#${category.id}`,
      description: products
        .filter((product) => product.category === category.id)
        .map((product) => product.name)
        .join(", "),
    })),
  },
  // { label: "Sectors", href: "/industries/" },
  // { label: "Selected Work", href: "/our-work/" },
  // { label: "Perspectives", href: "/insights/" },
  { label: "Connect", href: "/contact/" },
];

export const footerNavigation = {
  company: [
    { label: "Our Story", href: "/about/" },
    { label: "Selected Work", href: "/our-work/" },
    { label: "Perspectives", href: "/insights/" },
    { label: "Connect", href: "/contact/" },
  ],
  offerings: [
    { label: "Capabilities", href: "/solutions/" },
    { label: "Platforms", href: "/products/" },
    { label: "Sectors", href: "/industries/" },
  ],
} as const;
