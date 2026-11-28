export const contactPage = {
  hero: {
    eyebrow: "Connect",
    headline: "Let's talk about what you're building.",
    description:
      "Whether you have a technology challenge, a product idea or a partnership opportunity, we'd like to hear from you.",
  },
  details: {
    eyebrow: "Reach us",
    headline: "Direct lines to Cordova.",
    email: "info@cordova.com.ng",
    phone: "+234 701 676 0106",
    phoneAlt: "+234 805 465 9872",
    locations: [
      {
        city: "Lagos",
        address: "13 Sefiu Shogunro Street, Akute off Ojodu Berger, Lagos State",
      },
      {
        city: "Ilorin",
        address: "161, Ibrahim Taiwo Road, Opposite Stadium Complex, Ilorin, Kwara State",
      },
    ],
    hours: "Monday to Saturday · 7:00 – 18:00",
  },
  form: {
    eyebrow: "Send a message",
    headline: "Tell us about your project.",
    description:
      "Share a short note about what you need. Our team will follow up.",
    successMessage:
      "Thank you. Your message has been received — we'll be in touch shortly.",
  },
} as const;
