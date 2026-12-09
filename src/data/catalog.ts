import type { CatalogItem, CategoryTab } from "../types/catalog";

export const CATEGORY_TABS: CategoryTab[] = [
  { id: "all", label: "All" },
  { id: "web-app", label: "Web Apps" },
  { id: "landing-page", label: "Landing Pages" },
  { id: "ai-agent", label: "AI Agents" },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "fyura-productivity",
    title: "Fyura Productivity",
    category: "web-app",
    categoryLabel: "Web App",
    status: "Live",
    statusTone: "live",
    tiltClass: "tilt-left-1",
    accent: "#06d6c6",
    summary:
      "Personal productivity workspace with 12-column draggable Bento grids, time-block tracking, and spectrum glass tokens.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://fyura-productivity.vercel.app/dashboard",
    liveLabel: "Open Live Demo",
    repoUrl: "https://github.com/naufallariff/fyura-productivity/tree/main",
    highlights: [
      "6-spectrum color tokens with deliberate navy dark mode.",
      "Draggable, resizable 12-column Bento dashboard.",
      "Daily time-block tracker, weekly scheduler, and Kanban board.",
    ],
  },
  {
    id: "fyura-foundation-ds",
    title: "Fyura Design System",
    category: "web-app",
    categoryLabel: "Design System",
    status: "Live",
    statusTone: "live",
    tiltClass: "tilt-right-1",
    accent: "#6842f5",
    summary:
      "Public UI foundation and token exhibition enforcing WCAG AA contrast, 44px touch targets, and SVG orbit framing.",
    stack: ["Design Tokens", "CSS Color-Mix", "WCAG AA"],
    liveUrl: "https://fyura-productivity.vercel.app/foundation",
    liveLabel: "Open Live Demo",
    repoUrl: "https://github.com/naufallariff/fyura-productivity/tree/main",
    highlights: [
      "Independent foreground/background pairs for nested inputs.",
      "44px minimum hit areas and visible 3px focus rings.",
      "Full reduced-motion accessibility support.",
    ],
  },
  {
    id: "sme-storefront-blueprint",
    title: "SME / UMKM Storefront",
    category: "landing-page",
    categoryLabel: "Landing Page",
    status: "Template",
    statusTone: "template",
    tiltClass: "tilt-left-2",
    accent: "#185be8",
    summary:
      "Fast mobile landing page structure for local businesses to present offers, pricing, and direct WhatsApp or form orders.",
    stack: ["Responsive UI", "Conversion Copy", "Fast Load"],
    repoUrl: "https://github.com/naufallariff",
    highlights: [
      "Clear 5-second value headline and offer breakdown.",
      "Mobile-optimized product cards with zero layout shift.",
      "Bilingual English or Bahasa Indonesia copywriting.",
    ],
  },
  {
    id: "ai-support-triage-agent",
    title: "Customer FAQ & Lead Agent",
    category: "ai-agent",
    categoryLabel: "AI Agent",
    status: "Template",
    statusTone: "template",
    tiltClass: "tilt-right-2",
    accent: "#c6f32f",
    summary:
      "Grounded AI assistant configured on your business docs to answer customer FAQs and qualify leads safely.",
    stack: ["Guardrails", "Knowledge Base", "Human Handoff"],
    repoUrl: "https://github.com/naufallariff",
    highlights: [
      "Answers strictly from verified pricing and policy documents.",
      "Captures contact details and escalates edge cases to humans.",
      "Tested against real customer questions before launch.",
    ],
  },
  {
    id: "community-hub-portal",
    title: "Community & Event Hub",
    category: "landing-page",
    categoryLabel: "Landing Page",
    status: "Template",
    statusTone: "template",
    tiltClass: "tilt-left-1",
    accent: "#ff853c",
    summary:
      "Landing page for communities and organizations with event schedules, onboarding steps, and member resource guides.",
    stack: ["Event Schedule", "Onboarding UI", "Accessible Web"],
    repoUrl: "https://github.com/naufallariff",
    highlights: [
      "Clean event timeline and initiative highlights.",
      "Fast member onboarding flow on mobile devices.",
      "Optional embedded AI guide for community rules.",
    ],
  },
  {
    id: "internal-ops-agent",
    title: "Internal SOP Assistant",
    category: "ai-agent",
    categoryLabel: "AI Agent",
    status: "Template",
    statusTone: "template",
    tiltClass: "tilt-right-1",
    accent: "#c51b62",
    summary:
      "Internal team AI workflow that answers SOP questions and formats recurring operational summaries.",
    stack: ["SOP Retrieval", "Structured Output", "Role Prompts"],
    repoUrl: "https://github.com/naufallariff",
    highlights: [
      "Indexes internal playbooks for instant team lookup.",
      "Outputs clean Markdown/JSON briefs for trackers.",
      "Built with transparent role boundaries.",
    ],
  },
];
