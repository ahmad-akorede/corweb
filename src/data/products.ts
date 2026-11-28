export type ProductCategoryId = "fintech" | "enterprise" | "commerce";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategoryId;
  summary: string;
  href: string;
  image: string;
  featured?: boolean;
  tagline?: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: "fintech",
    label: "Financial technology",
    description:
      "Platforms and infrastructure that support modern financial operations.",
  },
  {
    id: "enterprise",
    label: "Business and enterprise",
    description:
      "Software systems designed for operational clarity and organisational scale.",
  },
  {
    id: "commerce",
    label: "Commerce and mobility",
    description:
      "Digital products that support commerce experiences and mobility services.",
  },
];

export const products: Product[] = [
  {
    id: "primax",
    name: "PRIMAX",
    slug: "primax",
    category: "fintech",
    summary: "Financial technology platform within the Cordova product suite.",
    tagline: "Financial operations platform",
    href: "/products/#primax",
    image: "/images/products/primax.jpg",
    featured: true,
  },
  {
    id: "dovacore",
    name: "DovaCORE",
    slug: "dovacore",
    category: "fintech",
    summary: "Core financial technology infrastructure built for institutional use.",
    tagline: "Institutional core systems",
    href: "/products/#dovacore",
    image: "/images/products/dovacore.jpg",
  },
  {
    id: "amanahcore",
    name: "AmanahCORE",
    slug: "amanahcore",
    category: "fintech",
    summary: "Financial technology platform focused on specialised core operations.",
    tagline: "Specialised financial core",
    href: "/products/#amanahcore",
    image: "/images/products/amanahcore.jpg",
  },
  {
    id: "connectify",
    name: "Connectify",
    slug: "connectify",
    category: "fintech",
    summary: "Connectivity and integration layer for financial technology systems.",
    tagline: "Financial connectivity layer",
    href: "/products/#connectify",
    image: "/images/products/connectify.jpg",
  },
  {
    id: "cordova-erp",
    name: "Cordova ERP",
    slug: "cordova-erp",
    category: "enterprise",
    summary: "Enterprise resource planning software for business operations.",
    tagline: "Enterprise operations suite",
    href: "/products/#cordova-erp",
    image: "/images/products/cordova-erp.jpg",
  },
  {
    id: "medovah",
    name: "Medovah",
    slug: "medovah",
    category: "enterprise",
    summary: "Enterprise software platform within the Cordova business suite.",
    tagline: "Enterprise platform",
    href: "/products/#medovah",
    image: "/images/products/medovah.jpg",
  },
  {
    id: "andala",
    name: "ANDALA",
    slug: "andala",
    category: "commerce",
    summary: "Commerce and mobility product within the Cordova portfolio.",
    tagline: "Commerce and mobility",
    href: "/products/#andala",
    image: "/images/products/andala.jpg",
    featured: true,
  },
  {
    id: "tarova",
    name: "TAROVA",
    slug: "tarova",
    category: "commerce",
    summary: "Commerce and mobility product within the Cordova portfolio.",
    tagline: "Mobility experience platform",
    href: "/products/#tarova",
    image: "/images/products/tarova.jpg",
  },
];

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getSecondaryProducts(): Product[] {
  return products.filter((product) => !product.featured);
}

export function getProductsByCategory(category: ProductCategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
