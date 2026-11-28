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

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Capabilities", href: "/solutions/" },
  {
    label: "Innovations",
    href: "/products/",
    children: productCategories
      .map((category) => {
        const categoryProducts = products.filter(
          (product) => product.category === category.id,
        );

        if (categoryProducts.length === 0) {
          return null;
        }

        return {
          label: category.label,
          href: `/products/#${category.id}`,
          description: categoryProducts.map((product) => product.name).join(", "),
        };
      })
      .filter((item): item is NavChild => item != null),
  },
  // { label: "Sectors", href: "/industries/" },
  // { label: "Selected Work", href: "/our-work/" },
  // { label: "Perspectives", href: "/insights/" },
  { label: "Connect", href: "/contact/" },
];

export const footerNavigation = {
  company: [
    { label: "About", href: "/about/" },
    // { label: "Selected Work", href: "/our-work/" },
    // { label: "Perspectives", href: "/insights/" },
    { label: "Connect", href: "/contact/" },
  ],
  offerings: [
    { label: "Capabilities", href: "/solutions/" },
    { label: "Innovations", href: "/products/" },
    // { label: "Sectors", href: "/industries/" },
  ],
} as const;
