export interface Industry {
  id: string;
  name: string;
  href: string;
  image: string;
}

export const industries: Industry[] = [
  {
    id: "financial-services",
    name: "Financial Services",
    href: "/industries/",
    image: "/images/industries/financial.jpg",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    href: "/industries/",
    image: "/images/industries/healthcare.jpg",
  },
  {
    id: "transportation",
    name: "Transportation and Logistics",
    href: "/industries/",
    image: "/images/industries/logistics.jpg",
  },
  {
    id: "retail",
    name: "Retail and Commerce",
    href: "/industries/",
    image: "/images/industries/retail.jpg",
  },
  {
    id: "cooperatives",
    name: "Cooperatives and Lending",
    href: "/industries/",
    image: "/images/industries/cooperatives.jpg",
  },
];
