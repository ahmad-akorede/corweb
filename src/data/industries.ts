export interface Industry {
  id: string;
  name: string;
  summary: string;
  href: string;
  image: string;
}

export const industries: Industry[] = [
  {
    id: "financial-services",
    name: "Financial Services and Banking",
    summary:
      "Technology foundations for institutions that need reliable financial operations and digital delivery.",
    href: "/industries/",
    image: "/images/industries/financial.jpg",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    summary:
      "Software systems that support clinical and operational coordination with care for process clarity.",
    href: "/industries/",
    image: "/images/industries/healthcare.jpg",
  },
  {
    id: "transportation",
    name: "Transportation and Logistics",
    summary:
      "Digital platforms that help organisations manage movement, routing and operational visibility.",
    href: "/industries/",
    image: "/images/industries/logistics.jpg",
  },
  {
    id: "retail",
    name: "Retail and Commerce",
    summary:
      "Commerce technology that connects channels, inventory and customer-facing digital experiences.",
    href: "/industries/",
    image: "/images/industries/retail.jpg",
  },
  {
    id: "cooperatives",
    name: "Cooperatives and Lending",
    summary:
      "Purpose-built systems for cooperative and lending organisations with specialised operating models.",
    href: "/industries/",
    image: "/images/industries/cooperatives.jpg",
  },
];
