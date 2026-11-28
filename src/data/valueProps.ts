export interface ValueProp {
  id: string;
  title: string;
  summary: string;
}

export const valueProps: ValueProp[] = [
  {
    id: "business-first",
    title: "Business-first thinking",
    summary:
      "We start with the operational reality of your organisation, then engineer technology that serves it.",
  },
  {
    id: "engineering-excellence",
    title: "Engineering excellence",
    summary:
      "Careful architecture, disciplined delivery and software designed to remain dependable as requirements grow.",
  },
  {
    id: "industry-understanding",
    title: "Industry understanding",
    summary:
      "Context matters. We design with an appreciation for the domains our platforms are expected to support.",
  },
  {
    id: "long-term-partnership",
    title: "Long-term technology partnership",
    summary:
      "We build for continuity — systems and relationships intended to support progress over time.",
  },
];
