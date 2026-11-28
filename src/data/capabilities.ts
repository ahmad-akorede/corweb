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
    summary:
      "Custom software design and development for complex operational and product requirements.",
    href: "/solutions/#software-engineering",
    image: "/images/capabilities/software.jpg",
    featured: true,
  },
  {
    id: "financial-technology",
    title: "Financial Technology Infrastructure",
    summary:
      "Core platforms and rails that support modern financial services and institutional workflows.",
    href: "/solutions/#financial-technology",
    image: "/images/capabilities/fintech.jpg",
    featured: true,
  },
  {
    id: "enterprise-software",
    title: "Enterprise Software",
    summary:
      "Business systems that improve coordination, visibility and decision-making across teams.",
    href: "/solutions/#enterprise-software",
    image: "/images/capabilities/enterprise.jpg",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    summary:
      "Technology programmes that modernise processes, platforms and delivery models.",
    href: "/solutions/#digital-transformation",
    image: "/images/capabilities/transformation.jpg",
  },
  {
    id: "api-integration",
    title: "API Development and Integration",
    summary:
      "APIs and systems integration that connect platforms across the enterprise landscape.",
    href: "/solutions/#api-integration",
    image: "/images/capabilities/api.jpg",
  },
];
