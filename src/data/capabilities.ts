export interface Capability {
  id: string;
  title: string;
  summary: string;
  href: string;
  image: string;
  featured?: boolean;
}

export const capabilities: Capability[] = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    summary: "Custom software. Built around your business.",
    href: "/solutions/#software-engineering",
    image: "/images/capabilities/software.jpg",
    featured: true,
  },
  {
    id: "financial-technology",
    title: "Financial Technology",
    summary: "Infrastructure powering financial services.",
    href: "/solutions/#financial-technology",
    image: "/images/capabilities/fintech.jpg",
    featured: true,
  },
  {
    id: "enterprise-software",
    title: "Enterprise Solutions",
    summary: "Smarter systems for better operations.",
    href: "/solutions/#enterprise-software",
    image: "/images/capabilities/enterprise.jpg",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    summary: "Modernising how organisations work.",
    href: "/solutions/#digital-transformation",
    image: "/images/capabilities/transformation.jpg",
  },
  {
    id: "api-integration",
    title: "API and Integration",
    summary: "Connecting systems. Enabling possibilities.",
    href: "/solutions/#api-integration",
    image: "/images/capabilities/api.jpg",
  },
];
