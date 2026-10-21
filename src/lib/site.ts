// Single source of truth for company identity (NAP consistency).
// Values wrapped in [CONFIRM: ...] are placeholders awaiting real details.
export const SITE = {
  name: "Tribond Innovations",
  legalName: "Tribond Innovations LLP",
  tagline: "Ideas. Engineered into Impact.",
  description:
    "Tribond Innovations LLP is an independent software development company in Pune, Maharashtra, helping businesses plan and build web products, mobile apps and digital tools.",
  email: "tribondinnovations@gmail.com",
  phone: "+91 9021044679",
  location: "Pune, Maharashtra",
  sameAs: [] as string[], // [CONFIRM: real social profile URLs]
  updated: "2026-10-19",
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  definition: string;
  includes: string[];
  forWho: string[];
  faqs: { q: string; a: string }[];
};

// [CONFIRM: service list] Assumed offerings; adjust to what Tribond actually sells.
export const SERVICES: Service[] = [
  {
    slug: "web-development",
    name: "Web product development",
      short: "Custom websites, web apps and customer portals designed for clarity and long-term use.",
    definition:
      "We plan and build websites, web applications and customer portals around your business goals and your users’ needs. Depending on the project, work can include discovery, interface design, front-end and back-end development, launch preparation and handover. You approve a written scope before work begins and review progress as the product takes shape.",
    includes: [
      "Scoping workshop and written specification",
      "Interface design and a clickable prototype",
      "Front-end and back-end build, with tests for core flows",
      "Hosting setup, launch checklist and handover documentation",
    ],
    forWho: [
      "Founders turning a validated idea into a first product",
      "Businesses replacing an outdated site or spreadsheet workflow",
    ],
    faqs: [
      {
        q: "What does a web project cost?",
        a: "Pricing depends on the agreed scope. After an initial conversation, we provide a written estimate for a defined project or a monthly arrangement for ongoing work. You can review the proposal before deciding whether to proceed.",
      },
      {
        q: "Which technologies do you use?",
        a: "We choose per project and explain why. Typically a modern TypeScript stack with React on the front end and a managed database, because it is widely supported and easy to hire for later.",
      },
      {
        q: "Who owns the code?",
        a: "You do. On final payment, the source code, accounts and documentation are transferred to you.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile app development",
      short: "iOS and Android apps planned around your users, product and platform needs.",
    definition:
      "We design and develop mobile apps for iOS and Android, from early product planning through testing and release preparation. The right approach depends on your users, required features and budget. Platforms, milestones and deliverables are agreed in advance, with review builds shared as development progresses.",
    includes: [
      "Platform and feature scoping",
      "Interface design following iOS and Android conventions",
      "Cross-platform or native build, chosen per project",
      "Store listing, submission and release support",
    ],
    forWho: [
      "Businesses adding a mobile channel for existing customers",
      "Teams that need an internal app for staff in the field",
    ],
    faqs: [
      {
        q: "Do you build native or cross-platform apps?",
        a: "Both. Cross-platform is usually faster and cheaper to maintain. We recommend native when the app depends on heavy device features or demanding performance, and we explain the trade-off before you decide.",
      },
      {
        q: "How long does an app take to build?",
        a: "Timelines depend on the feature list. We give a schedule with milestones once the scope is written down, and we update it openly if the scope changes.",
      },
      {
        q: "Will you handle the app store submission?",
        a: "Yes. We prepare the listing and submit under your developer accounts so the app stays in your name.",
      },
    ],
  },
  {
    slug: "product-design",
    name: "Product and UX design",
      short: "Research, user journeys and interface design that give your team a clear path to build.",
    definition:
      "We help define what a digital product should do and make it clear and useful for the people who rely on it. Work can include user and stakeholder research, journey mapping, wireframes, interface design and interactive prototypes. The result is a considered direction your team can use to make confident product and development decisions.",
    includes: [
      "User and stakeholder interviews",
      "Flow mapping and wireframes",
      "High-fidelity interface design and prototype",
      "Component library and handoff notes for developers",
    ],
    forWho: [
      "Teams preparing to build and wanting to reduce rework",
      "Products with drop-off or support load caused by confusing flows",
    ],
    faqs: [
      {
        q: "Can you design only, and let our team build?",
        a: "Yes. We deliver design files, a component library and handoff notes, and we stay available to answer developer questions during the build.",
      },
      {
        q: "Do you redesign existing products?",
        a: "Yes. We start by reviewing how the current product is used, then propose changes in order of impact rather than redesigning everything at once.",
      },
    ],
  },
];

export const PROCESS = [
  {
    name: "Discovery",
    text: "An initial conversation to understand your goals, your users and the challenge you want to solve.",
  },
  {
    name: "Scoping",
    text: "You receive a written proposal covering deliverables, exclusions, pricing and milestones. Work begins after the scope is approved.",
  },
  {
    name: "Build",
    text: "Development progresses in focused cycles, with working versions shared for review and feedback along the way.",
  },
  {
    name: "Handover",
    text: "The agreed code, project documentation and relevant access are handed over, with a walkthrough to support your next steps.",
  },
];

export const GENERAL_FAQS = [
  {
    q: "How do engagements usually work?",
    a: "Either a fixed price for a clearly defined scope, or a monthly retainer for ongoing product work. We recommend one after the discovery call based on how settled your requirements are.",
  },
  {
    q: "How do you price projects?",
    a: "We price from the written scope, not from a rate card. You get a single number or monthly figure before you commit, and changes to scope are priced separately and agreed in writing.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work remotely and schedule calls to overlap with your working hours.",
  },
];
