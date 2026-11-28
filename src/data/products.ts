export type ProductCategoryId =
  | "fintech"
  | "enterprise"
  | "commerce"
  | "education";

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
  /** Internal innovations page anchor / portfolio route */
  href: string;
  /** External product website */
  website: string;
  image: string;
  featured?: boolean;
  /** When false, product is omitted from the homepage portfolio. */
  showOnHome?: boolean;
  headline?: string;
  tagline?: string;
  /** Overlay domains shown on innovation cards */
  domains?: string;
  /** Capability chips on innovation cards */
  tags?: string[];
  /** Accent colour for card edge / label */
  accent?: string;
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
  {
    id: "education",
    label: "Education and Research",
    description:
      "Academic platforms that support scholarly publishing, research workflows and institutional knowledge.",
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
    website: "https://primax.com.ng/",
    image: "/images/products/primax.jpg",
    featured: true,
    domains: "Finance · Banking · Infrastructure",
    tags: ["Core Banking", "MFIs", "Cooperatives", "Lending"],
    accent: "#4778C7",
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
    website: "https://andala.com.ng/",
    image: "/images/products/andala.jpg",
    featured: true,
    domains: "Commerce · Payments · Technology",
    tags: ["Invoices", "Online Store", "Ticketing", "Crowdfunding"],
    accent: "#1C1C5C",
  },
  {
    id: "ujournal",
    name: "U-Journal",
    slug: "ujournal",
    category: "education",
    headline: "Scholarly publishing. Fully managed.",
    summary:
      "A university journal management system that streamlines manuscript submission, peer review, editorial workflow and publication for academic institutions.",
    href: "/products/#ujournal",
    website: "https://ujournal.com.ng/",
    image: "/images/products/ujournal.jpg",
    featured: true,
    domains: "Education · Research · Publishing",
    tags: [
      "Submissions",
      "Peer Review",
      "Editorial Workflow",
      "Issue Publishing",
    ],
    accent: "#2B5EA8",
  },
  {
    id: "medovah",
    name: "Medovah",
    slug: "medovah",
    category: "enterprise",
    headline: "Healthcare. Connected.",
    summary: "Enterprise software platform within the Cordova business suite.",
    href: "/products/#medovah",
    website: "https://www.medovva.com/",
    image: "/images/products/medovah.jpg",
    domains: "Healthcare · Enterprise · Technology",
    tags: ["Health Records", "Care Delivery", "Enterprise"],
    accent: "#3A67B3",
  },
  {
    id: "tarova",
    name: "TAROVA",
    slug: "tarova",
    category: "commerce",
    headline: "Commerce and mobility.",
    summary: "Commerce and mobility product within the Cordova portfolio.",
    href: "/products/#tarova",
    website: "https://tarova.com.ng/",
    image: "/images/products/tarova.jpg",
    domains: "Commerce · Mobility · Technology",
    tags: ["Commerce", "Mobility", "Digital"],
    accent: "#101828",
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
