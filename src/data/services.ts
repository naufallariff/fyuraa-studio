import type { CraftItem, ProcessStep, ServicePackage } from "../types/catalog";

export const BRAND_LINKS = {
  githubProfile: "https://github.com/naufallariff",
  fyuraRepo: "https://github.com/naufallariff/fyura-productivity/tree/main",
  fyuraLive: "https://fyura-productivity.vercel.app/dashboard",
  personalPortfolio: "https://naufalarif.vercel.app/en",
  uwaisWebsite: "https://uwais-telur-website.pages.dev/",
  uwaisReleases: "https://naufallariff.github.io/uwais-telur-releases/",
  fyuraFoundation: "https://fyura-productivity.vercel.app/foundation",
} as const;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "landing-page",
    eyebrow: "01 / WEB BUILD",
    title: "Custom Landing Pages",
    description:
      "A clear page to introduce your business, explain your offer and help visitors contact you.",
    deliverables: [
      "Tailored copy structure & responsive layout",
      "Mobile layout and keyboard navigation checks",
      "A clear contact or WhatsApp link",
    ],
    badgeColor: "#185be8",
    preselectedService: "Landing Page",
  },
  {
    id: "product-catalog",
    eyebrow: "02 / PRODUCT CATALOG",
    title: "Product Catalog",
    description:
      "A simple product catalog with details and a WhatsApp or inquiry link.",
    deliverables: [
      "Product list and detail sections",
      "WhatsApp or inquiry links",
      "Mobile checks and a handover guide",
    ],
    badgeColor: "#c6f32f",
    featured: true,
    preselectedService: "Product Catalog",
  },
  {
    id: "small-web-fix",
    eyebrow: "03 / WEB FIXES",
    title: "Small Web Fixes",
    description:
      "Help with a broken layout, unclear content or a small issue on an existing website.",
    deliverables: [
      "Review the issue and agree on scope",
      "Fix the agreed page or feature",
      "Check the change and explain the result",
    ],
    badgeColor: "#c51b62",
    preselectedService: "Small Web Fix",
  },
];

export const CRAFT_ITEMS: CraftItem[] = [
  {
    eyebrow: "SYSTEMS",
    title: "Consistent page styles",
    description:
      "I use shared styles to keep pages consistent and check text, controls and mobile layouts.",
    accent: "#6842f5",
    tiltClass: "tilt-left-1",
    spanClass: "lg:col-span-7",
  },
  {
    eyebrow: "PERFORMANCE",
    title: "Static & React websites",
    description:
      "I choose a simple setup for the agreed scope and check the site before handover.",
    accent: "#06d6c6",
    tiltClass: "tilt-right-1",
    spanClass: "lg:col-span-5",
  },
  {
    eyebrow: "WORKFLOW",
    title: "AI-assisted development",
    description:
      "I use AI tools to help draft, code and review. I check the work before delivery.",
    accent: "#c6f32f",
    tiltClass: "tilt-right-2",
    spanClass: "lg:col-span-5",
  },
  {
    eyebrow: "HONESTY",
    title: "Work you can inspect",
    description:
      "The catalog separates personal projects from work for Uwais Telur. Links show the actual work.",
    accent: "#ff853c",
    tiltClass: "tilt-left-2",
    spanClass: "lg:col-span-7",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01 / Scope",
    title: "Align on Goal & Constraints",
    description:
      "We define your target audience, core offer, required integrations, and realistic timeline before writing code.",
    accent: "#06d6c6",
  },
  {
    step: "02 / Build",
    title: "Build & Review",
    description:
      "You review a working preview. We check the copy, mobile layout and agreed features.",
    accent: "#6842f5",
  },
  {
    step: "03 / Ship",
    title: "Deploy & Clean Handoff",
    description:
      "We agree on hosting and handover. You receive the site files and notes for future updates.",
    accent: "#c6f32f",
  },
];
