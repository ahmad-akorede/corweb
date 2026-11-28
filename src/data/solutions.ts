export interface Solution {
  id: string;
  name: string;
  slug: string;
  summary: string;
}

/** Lightweight solution index used across navigation and listings. */
export const solutions: Solution[] = [
  {
    id: "software-engineering",
    name: "Custom Software Engineering",
    slug: "software-engineering",
    summary:
      "Custom software design and development for complex business requirements.",
  },
  {
    id: "financial-technology",
    name: "Financial Technology Infrastructure",
    slug: "financial-technology",
    summary:
      "Infrastructure and platforms that support modern financial services.",
  },
  {
    id: "enterprise-software",
    name: "Enterprise Software Solutions",
    slug: "enterprise-software",
    summary:
      "Business systems that improve operational coordination and decision-making.",
  },
  {
    id: "api-integration",
    name: "API Development and Systems Integration",
    slug: "api-integration",
    summary:
      "APIs and systems integration that connect platforms across the enterprise.",
  },
  {
    id: "digital-transformation",
    name: "Digital Transformation",
    slug: "digital-transformation",
    summary:
      "Technology programmes that modernise processes, platforms and delivery models.",
  },
  {
    id: "technology-consulting",
    name: "Technology Consulting and Architecture",
    slug: "technology-consulting",
    summary:
      "Advisory and architecture support for informed technology decisions.",
  },
];
