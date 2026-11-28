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
  { label: "Innovations", href: "/products/" },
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
