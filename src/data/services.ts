import type { CraftItem, ProcessStep, ServicePackage } from "../types/catalog";

export const BRAND_LINKS = {
  githubProfile: "https://github.com/naufallariff",
  fyuraRepo: "https://github.com/naufallariff/fyura-productivity/tree/main",
  fyuraLive: "https://fyura-productivity.vercel.app/dashboard",
  fyuraFoundation: "https://fyura-productivity.vercel.app/foundation",
} as const;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "landing-page",
    eyebrow: "01 / WEB BUILD",
    title: "Custom Landing Pages",
    description:
      "Conversion-focused pages for SMEs, companies, and communities with crisp hierarchy and zero layout shift.",
    deliverables: [
      "Tailored copy structure & responsive layout",
      "WCAG AA contrast & 44px touch targets",
      "Direct WhatsApp, form, or booking inquiry flow",
    ],
    badgeColor: "#185be8",
    preselectedService: "Landing Page",
  },
  {
    id: "ai-agent",
    eyebrow: "02 / AUTOMATION",
    title: "AI Agents Setup",
    description:
      "Practical AI workflows grounded in your verified docs with strict guardrails and human handoff.",
    deliverables: [
      "Use-case scoping & role instruction design",
      "Knowledge-source connection & fallback rules",
      "Edge-case testing & maintenance guide",
    ],
    badgeColor: "#c6f32f",
    featured: true,
    preselectedService: "AI Agent Setup",
  },
  {
    id: "bundle",
    eyebrow: "03 / FULL LAUNCH",
    title: "Site + AI Concierge",
    description:
      "Combine a high-clarity landing page with a grounded AI assistant that answers visitor questions and routes leads.",
    deliverables: [
      "Complete responsive landing page build",
      "Embedded FAQ & lead qualification agent",
      "Post-launch handoff & documentation",
    ],
    badgeColor: "#c51b62",
    preselectedService: "Both",
  },
];

export const CRAFT_ITEMS: CraftItem[] = [
  {
    eyebrow: "SYSTEMS",
    title: "Token-Driven Design Systems",
    description:
      "Every color, surface, border, and focus ring lives in clean CSS tokens with verified light and navy dark mode contrast.",
    accent: "#6842f5",
    tiltClass: "tilt-left-1",
    spanClass: "lg:col-span-7",
  },
  {
    eyebrow: "PERFORMANCE",
    title: "Fast Static & React Builds",
    description:
      "Compiled Tailwind CSS, code-split modals, and zero runtime bloat so pages stay well under LCP < 2.5s.",
    accent: "#06d6c6",
    tiltClass: "tilt-right-1",
    spanClass: "lg:col-span-5",
  },
  {
    eyebrow: "AI ENGINEERING",
    title: "Grounded Agent Guardrails",
    description:
      "Assistants answer from verified business documents, admit uncertainty cleanly, and hand off edge cases to humans.",
    accent: "#c6f32f",
    tiltClass: "tilt-right-2",
    spanClass: "lg:col-span-5",
  },
  {
    eyebrow: "HONESTY",
    title: "Proof Over Agency Hype",
    description:
      "No fabricated client counts or fake testimonials. Live builds, public GitHub repos, and clear status labels only.",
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
    title: "Atomic Slices & Review",
    description:
      "You inspect working previews early—copy, responsive layout, accessibility, and agent edge cases verified step by step.",
    accent: "#6842f5",
  },
  {
    step: "03 / Ship",
    title: "Deploy & Clean Handoff",
    description:
      "Production deployment with clean documentation, GitHub history, and full ownership of your code and workflows.",
    accent: "#c6f32f",
  },
];
