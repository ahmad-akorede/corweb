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
  /** When false, product is omitted from the homepage portfolio. */
  showOnHome?: boolean;
  headline?: string;
  tagline?: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: "fintech",
    label: "Financial Technology",
    description:
      "Platforms and infrastructure that support modern financial operations.",
  },
  {
    id: "enterprise",
    label: "Business and Enterprise",
    description:
      "Software systems designed for operational clarity and organisational scale.",
  },
  {
    id: "commerce",
    label: "Commerce and Mobility",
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
    headline: "Core banking. Without complexity.",
    summary:
      "Modern core banking infrastructure for microfinance institutions and cooperatives.",
    href: "/products/#primax",
    image: "/images/products/primax.jpg",
    featured: true,
  },
  {
    id: "andala",
    name: "ANDALA",
    slug: "andala",
    category: "commerce",
    headline: "Collect. Connect. Grow.",
    summary:
      "A smarter way to collect payments, manage commerce and grow digital businesses.",
    href: "/products/#andala",
    image: "/images/products/andala.jpg",
    featured: true,
  },
  {
    id: "dovacore",
    name: "DovaCORE",
    slug: "dovacore",
    category: "fintech",
    summary: "Core financial technology infrastructure built for institutional use.",
    href: "/products/#dovacore",
    image: "/images/products/dovacore.jpg",
    showOnHome: false,
  },
  {
    id: "amanahcore",
    name: "AmanahCORE",
    slug: "amanahcore",
    category: "fintech",
    summary: "Financial technology platform focused on specialised core operations.",
    href: "/products/#amanahcore",
    image: "/images/products/amanahcore.jpg",
    showOnHome: false,
  },
  {
    id: "connectify",
    name: "Connectify",
    slug: "connectify",
    category: "fintech",
    summary: "Connectivity and integration layer for financial technology systems.",
    href: "/products/#connectify",
    image: "/images/products/connectify.jpg",
    showOnHome: false,
  },
  {
    id: "cordova-erp",
    name: "Cordova ERP",
    slug: "cordova-erp",
    category: "enterprise",
    summary: "Enterprise resource planning software for business operations.",
    href: "/products/#cordova-erp",
    image: "/images/products/cordova-erp.jpg",
    showOnHome: false,
  },
  {
    id: "medovah",
    name: "Medovah",
    slug: "medovah",
    category: "enterprise",
    summary: "Enterprise software platform within the Cordova business suite.",
    href: "/products/#medovah",
    image: "/images/products/medovah.jpg",
  },
  {
    id: "tarova",
    name: "TAROVA",
    slug: "tarova",
    category: "commerce",
    summary: "Commerce and mobility product within the Cordova portfolio.",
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

export function getHomeSecondaryProducts(): Product[] {
  return products.filter(
    (product) => !product.featured && product.showOnHome !== false,
  );
}

export function getProductsByCategory(category: ProductCategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
