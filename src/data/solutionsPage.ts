export const solutionsPage = {
  hero: {
    eyebrow: "Our Solutions",
    headline: "We engineer the technology behind better business.",
    description:
      "From custom software to financial infrastructure, we design and build technology that helps organisations solve complex challenges and move forward.",
    primaryCta: { label: "Explore our capabilities", href: "#capabilities" },
    secondaryCta: { label: "Discuss a project", href: "/contact/" },
  },
  intro: {
    eyebrow: "What we do",
    headline: "Complex challenges. Thoughtfully engineered solutions.",
    paragraphs: [
      "Every organisation has different systems, processes and ambitions. We work with businesses to understand their challenges and develop technology solutions that fit their operational realities.",
      "Whether building a new platform, modernising existing systems or connecting multiple services, our focus is on delivering technology that works.",
    ],
  },
  capabilities: {
    eyebrow: "Our Capabilities",
    headline: "Technology capabilities. Built around your needs.",
    description:
      "We bring together software engineering, infrastructure expertise and practical industry knowledge to deliver technology across different business environments.",
    items: [
      {
        id: "software-engineering",
        number: "01",
        name: "Custom Software Engineering",
        headline: "Software built around your business.",
        description:
          "We design and develop custom software applications tailored to specific business processes, operational requirements and product ambitions.",
        deliverables: [
          "Custom web application development",
          "Business and workflow applications",
          "Backend system engineering",
          "Enterprise application development",
          "Software architecture and technical design",
        ],
        image: "/images/capabilities/software.jpg",
      },
      {
        id: "financial-technology",
        number: "02",
        name: "Financial Technology Infrastructure",
        headline: "Infrastructure for modern financial services.",
        description:
          "We engineer financial technology platforms and infrastructure that support financial institutions, payment operations and digital financial services.",
        deliverables: [
          "Core banking and financial systems",
          "Banking and financial API infrastructure",
          "Payment system integration",
          "Financial transaction workflows",
          "Digital financial service infrastructure",
        ],
        image: "/images/capabilities/fintech.jpg",
      },
      {
        id: "enterprise-software",
        number: "03",
        name: "Enterprise Software Solutions",
        headline: "Better systems. Smarter operations.",
        description:
          "We build business applications that help organisations coordinate operations, manage information and improve visibility across their activities.",
        deliverables: [
          "Enterprise resource planning systems",
          "Business process automation",
          "Management information systems",
          "Operational management platforms",
          "Workflow and reporting solutions",
        ],
        image: "/images/capabilities/enterprise.jpg",
      },
      {
        id: "api-integration",
        number: "04",
        name: "API Development and Systems Integration",
        headline: "Connecting technology. Unlocking possibilities.",
        description:
          "We develop APIs and integration solutions that enable applications, platforms and external services to communicate reliably.",
        deliverables: [
          "REST API development",
          "Third-party service integration",
          "Payment gateway integration",
          "Banking and financial integrations",
          "System interoperability solutions",
        ],
        image: "/images/capabilities/api.jpg",
      },
      {
        id: "digital-transformation",
        number: "05",
        name: "Digital Transformation",
        headline: "Modernising how organisations work.",
        description:
          "We help organisations rethink existing processes and adopt technology that improves efficiency, service delivery and operational effectiveness.",
        deliverables: [
          "Business process digitisation",
          "Legacy system modernisation",
          "Digital workflow automation",
          "Platform migration and modernisation",
          "Technology adoption support",
        ],
        image: "/images/capabilities/transformation.jpg",
      },
      {
        id: "technology-consulting",
        number: "06",
        name: "Technology Consulting and Architecture",
        headline: "The right technology decisions start here.",
        description:
          "We help organisations evaluate technology requirements, define technical direction and make informed decisions before and during implementation.",
        deliverables: [
          "Technology strategy and advisory",
          "Software architecture design",
          "Technical project assessment",
          "Infrastructure planning",
          "Technology implementation guidance",
        ],
        image: "/images/about/engineering.jpg",
      },
    ],
  },
  process: {
    eyebrow: "Our Process",
    headline: "From business challenge to working technology.",
    description:
      "A disciplined approach helps us turn complex requirements into practical, dependable technology.",
    stages: [
      {
        number: "01",
        title: "Discover",
        description:
          "We understand your business, objectives, challenges and existing technology environment.",
      },
      {
        number: "02",
        title: "Define",
        description:
          "We translate requirements into a clear solution direction, technical architecture and implementation plan.",
      },
      {
        number: "03",
        title: "Engineer",
        description:
          "We design, develop and integrate the technology required to deliver the solution.",
      },
      {
        number: "04",
        title: "Validate",
        description:
          "We test functionality, performance, reliability and usability before deployment.",
      },
      {
        number: "05",
        title: "Evolve",
        description:
          "We support continuous improvement as your business requirements and technology needs change.",
      },
    ],
  },
  industries: {
    eyebrow: "Industry Experience",
    headline: "Technology shaped by industry realities.",
    description:
      "We understand that technology requirements differ across sectors. Our solutions are developed with consideration for the processes, systems and operational demands of the industries they serve.",
    items: [
      {
        id: "financial-services",
        name: "Financial Services and Banking",
        description:
          "Systems and infrastructure for institutions managing financial products, operations and customer services.",
        href: "/industries/",
        image: "/images/industries/financial.jpg",
      },
      {
        id: "cooperatives",
        name: "Cooperatives and Lending",
        description:
          "Technology that supports cooperative structures, lending operations and member-focused financial services.",
        href: "/industries/",
        image: "/images/industries/cooperatives.jpg",
      },
      {
        id: "healthcare",
        name: "Healthcare",
        description:
          "Software and platforms that help healthcare organisations manage care delivery and operational workflows.",
        href: "/industries/",
        image: "/images/industries/healthcare.jpg",
      },
      {
        id: "transportation",
        name: "Transportation and Logistics",
        description:
          "Digital solutions for coordination, visibility and operational efficiency across logistics environments.",
        href: "/industries/",
        image: "/images/industries/logistics.jpg",
      },
      {
        id: "retail",
        name: "Retail and Commerce",
        description:
          "Technology for commerce operations, payments and digital customer experiences.",
        href: "/industries/",
        image: "/images/industries/retail.jpg",
      },
    ],
  },
  ecosystem: {
    eyebrow: "Beyond Services",
    headline: "Engineering capabilities. Real-world platforms.",
    description:
      "Our engineering expertise also powers a growing portfolio of technology products designed to address practical challenges across industries.",
    productIds: [
      "primax",
      "dovacore",
      "amanahcore",
      "connectify",
      "andala",
      "cordova-erp",
      "medovah",
      "tarova",
    ],
    cta: { label: "Explore our products", href: "/products/" },
  },
  cta: {
    headline: "Have a challenge worth solving?",
    description:
      "Let's understand what your organisation needs and engineer a technology solution that moves you forward.",
    primaryCta: { label: "Discuss your project", href: "/contact/" },
    secondaryCta: { label: "Contact Cordova", href: "/contact/" },
  },
} as const;
