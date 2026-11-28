import { productCategories, products } from "@/data/products";
import { solutions } from "@/data/solutions";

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

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  {
    label: "Solutions",
    href: "/solutions/",
    children: solutions.map((solution) => ({
      label: solution.name,
      href: `/solutions/#${solution.slug}`,
      description: solution.summary,
    })),
  },
  {
    label: "Products",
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
  { label: "Industries", href: "/industries/" },
  { label: "Our Work", href: "/our-work/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNavigation = {
  company: [
    { label: "About", href: "/about/" },
    { label: "Our Work", href: "/our-work/" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
  offerings: [
    { label: "Solutions", href: "/solutions/" },
    { label: "Products", href: "/products/" },
    { label: "Industries", href: "/industries/" },
  ],
} as const;
