export interface Solution {
  id: string;
  name: string;
  slug: string;
  summary: string;
}

export const solutions: Solution[] = [
  {
    id: "software-engineering",
    name: "Software engineering",
    slug: "software-engineering",
    summary:
      "Custom software design and development for complex business requirements.",
  },
  {
    id: "financial-technology",
    name: "Financial technology",
    slug: "financial-technology",
    summary:
      "Infrastructure and platforms that support modern financial services.",
  },
  {
    id: "enterprise-software",
    name: "Enterprise software",
    slug: "enterprise-software",
    summary:
      "Business systems that improve operational coordination and decision-making.",
  },
  {
    id: "digital-transformation",
    name: "Digital transformation",
    slug: "digital-transformation",
    summary:
      "Technology programmes that modernise processes, platforms and delivery models.",
  },
  {
    id: "api-integration",
    name: "API development and integration",
    slug: "api-integration",
    summary:
      "APIs and systems integration that connect platforms across the enterprise.",
  },
];
