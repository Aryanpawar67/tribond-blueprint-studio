// Single source of truth for company identity (NAP consistency).
// Values wrapped in [CONFIRM: ...] are placeholders awaiting real details.
export const SITE = {
  name: "Tribond Innovations",
  legalName: "Tribond Innovations LLP",
  tagline: "Ideas. Engineered into Impact.",
  description:
    "Tribond Innovations LLP designs and builds web products, mobile apps and internal software for businesses that need dependable engineering.",
  email: "", // [CONFIRM: contact email]
  phone: "", // [CONFIRM: phone number]
  address: "", // [CONFIRM: registered office address]
  hours: "Monday to Friday, 10:00 to 18:00 IST", // [CONFIRM: business hours]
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
    short: "Websites, web apps and customer portals built to be maintained.",
    definition:
      "Web product development is the design and build of a website or browser-based application, from first scope to launch. It suits founders and teams who need a product their customers use every day. We agree the scope in writing, build in short reviewed cycles, and hand over the code, hosting access and documentation.",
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
        a: "It depends on scope. After a discovery call we send a written estimate with a fixed price for a defined scope, or a monthly rate for ongoing work. We do not quote before we understand the problem.",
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
    short: "iOS and Android apps from one codebase where it makes sense.",
    definition:
      "Mobile app development covers the design, build and store release of apps for iPhone and Android. It is for companies whose customers or field staff need something on their phone, not just a website. We confirm the platforms and features up front, ship test builds as we go, and manage the App Store and Play Store submission.",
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
    short: "Research, flows and interfaces your team can build from.",
    definition:
      "Product and UX design is the work of deciding what a product should do and how people will use it, before and during the build. It is for teams who have an idea or an existing product that confuses users. We interview users where possible, map the key flows, and deliver tested prototypes and a design system.",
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
    text: "A call to understand the problem, the people affected and what success looks like. No charge, no obligation.",
  },
  {
    name: "Scoping",
    text: "We write down what will be built, what will not, the price model and the milestones. You approve it before work starts.",
  },
  {
    name: "Build",
    text: "Short cycles with a working version to review at the end of each. You see progress in the product, not in slide decks.",
  },
  {
    name: "Handover",
    text: "Code, accounts, documentation and a walkthrough for your team. Ongoing support is available but never required.",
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
