// Single source of truth for company identity (NAP consistency).
// Values wrapped in [CONFIRM: ...] are placeholders awaiting real details.
export const SITE = {
  name: "Tribond Innovations",
  legalName: "RENNEXA INNOVATIONS LLP",
  tagline: "Building Intelligent Solutions. Creating Real-World Impact.",
  description:
    "RENNEXA INNOVATIONS LLP is an independent software development company in Pune, Maharashtra, helping businesses plan and build web products, mobile apps and digital tools.",
  email: "rennexainnovations@gmail.com",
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

// [CONFIRM: service list] Assumed offerings; adjust to what Rennexa actually sells.
export const SERVICES: Service[] = [
  {
    slug: "web-development",
    name: "Web product development",
      short: "Custom websites, web apps and customer portals designed for clarity and long-term use.",
    definition:
      "We plan and build websites, web applications and customer portals around your business goals and your users’ needs. Depending on the project, work can include discovery, interface design, front-end and back-end development, launch preparation and handover. You approve a written scope before work begins and review progress as the product takes shape.",
    includes: [
      "Project discovery and a written specification",
      "Interface design and a clickable prototype",
      "Front-end and back-end build, with tests for core flows",
      "Launch preparation and handover documentation",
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
        a: "Technology choices depend on your product requirements, existing systems and long-term plans. We explain the trade-offs as part of project planning.",
      },
      {
        q: "Who owns the code?",
        a: "Code ownership, project access and transfer arrangements are agreed in writing before work begins. The agreed project deliverables are provided at handover.",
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
      "Release preparation and support, as agreed in the project scope",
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
        a: "The schedule depends on the agreed features and project scope. We outline milestones in the written proposal and discuss any changes together.",
      },
      {
        q: "Will you handle the app store submission?",
        a: "Release support can be included in the project scope. App listings are prepared under your developer accounts so the app remains in your business’s name.",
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
    a: "Engagements can be scoped as a fixed-price project or an ongoing monthly arrangement. The right format depends on how clearly the work is defined and what support you need.",
  },
  {
    q: "How do you price projects?",
    a: "We prepare pricing against the agreed scope rather than a generic rate card. You can review the written estimate before committing, and any changes are discussed before the scope is updated.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We are based in Pune, Maharashtra, and can discuss remote collaboration for projects in other locations.",
  },
];
