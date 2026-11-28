export const aboutPage = {
  hero: {
    eyebrow: "About Cordova",
    headline: "Technology is only powerful when it moves people and businesses forward.",
    description:
      "We are a technology company engineering software, financial infrastructure and digital solutions for organisations building what comes next.",
    primaryCta: { label: "Explore our capabilities", href: "/solutions/" },
    secondaryCta: { label: "Talk to our team", href: "/contact/" },
  },
  whoWeAre: {
    eyebrow: "Who we are",
    headline: "We build technology around the way businesses actually work.",
    paragraphs: [
      "Cordova Business Solution Limited is a technology company focused on engineering software, building financial technology infrastructure and delivering digital solutions that help organisations operate, adapt and grow.",
      "Our work spans financial services, enterprise operations, commerce, healthcare and mobility. We combine engineering expertise with practical industry understanding to develop systems that solve real operational challenges.",
      "We believe technology should do more than digitise existing processes. It should create better ways for organisations to operate, serve customers and pursue new opportunities.",
    ],
  },
  approach: {
    eyebrow: "How we think",
    headline: "Understand the problem. Engineer the possibility.",
    description:
      "Great technology starts with understanding. We look beyond the immediate request to understand the systems, people and business processes behind every challenge.",
    principles: [
      {
        number: "01",
        title: "Understand Before We Build",
        description:
          "We take time to understand the business context, operational challenges and outcomes technology is expected to support.",
      },
      {
        number: "02",
        title: "Engineer with Purpose",
        description:
          "We prioritise thoughtful architecture, practical design and dependable engineering over unnecessary complexity.",
      },
      {
        number: "03",
        title: "Build for Real-World Use",
        description:
          "Our solutions are designed around actual workflows, users and the environments in which organisations operate.",
      },
      {
        number: "04",
        title: "Evolve with the Business",
        description:
          "We believe technology should remain adaptable as organisations grow, their needs change and new opportunities emerge.",
      },
    ],
  },
  missionVision: {
    mission: {
      label: "Mission",
      statement:
        "To engineer practical, dependable technology that helps businesses and institutions operate better, innovate and create meaningful value.",
    },
    vision: {
      label: "Vision",
      statement:
        "To become a trusted technology partner powering business transformation and digital progress across Africa and beyond.",
    },
  },
  values: {
    eyebrow: "What guides us",
    headline: "The principles behind everything we build.",
    items: [
      {
        title: "Innovation",
        description:
          "We continuously explore better ways to solve problems and create value through technology.",
      },
      {
        title: "Integrity",
        description:
          "We approach our work with honesty, accountability and respect for the organisations that trust us.",
      },
      {
        title: "Excellence",
        description:
          "We pursue quality in our thinking, engineering and delivery.",
      },
      {
        title: "Practicality",
        description:
          "We believe the best solutions are those that work effectively in real business environments.",
      },
      {
        title: "Partnership",
        description:
          "We value collaboration and build relationships around shared goals and long-term progress.",
      },
    ],
  },
  ecosystem: {
    eyebrow: "What we are building",
    headline: "One engineering vision. Multiple possibilities.",
    description:
      "From financial infrastructure to enterprise software and digital platforms, our products reflect a shared commitment to solving important problems through technology.",
    groups: [
      {
        id: "fintech",
        label: "Financial Technology",
        productIds: ["primax", "dovacore", "amanahcore", "connectify"],
      },
      {
        id: "enterprise",
        label: "Enterprise & Healthcare",
        productIds: ["cordova-erp", "medovah"],
      },
      {
        id: "commerce",
        label: "Commerce & Mobility",
        productIds: ["andala", "tarova"],
      },
    ],
  },
  cta: {
    headline: "Let's engineer what's next.",
    description:
      "Have a business challenge, an ambitious idea or a technology project in mind? We'd like to hear about it.",
    primaryCta: { label: "Start a conversation", href: "/contact/" },
    secondaryCta: { label: "Explore our solutions", href: "/solutions/" },
  },
} as const;
