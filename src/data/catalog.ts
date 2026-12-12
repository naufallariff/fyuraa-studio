import type { CatalogItem, CategoryTab } from "../types/catalog";
export const CATEGORY_TABS: CategoryTab[] = [{"id": "all", "label": "All"}, {"id": "web-app", "label": "Apps"}, {"id": "landing-page", "label": "Websites"}];
export const CATALOG_ITEMS: CatalogItem[] = [
  {
    "id": "uwais-telur-website",
    "title": "Uwais Telur Website",
    "category": "landing-page",
    "categoryLabel": "Business / Website",
    "status": "Live",
    "statusTone": "live",
    "tiltClass": "tilt-left-1",
    "accent": "#185be8",
    "summary": "Egg catalog with Indonesian and English pages, product information and WhatsApp inquiries.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Cloudflare Pages"
    ],
    "liveUrl": "https://uwais-telur-website.pages.dev/",
    "liveLabel": "Visit site",
    "highlights": [
      "One of three deliverables for the same business: website, POS and release site.",
      "Product browsing, WhatsApp inquiries and location information."
    ],
    "images": [
      {
        "src": "media/projects/uwais-website.png",
        "alt": "Uwais Telur website with egg products and WhatsApp inquiry",
        "caption": "Live website overview, captured December 2026."
      }
    ]
  },
  {
    "id": "uwais-telur-pos",
    "title": "Uwais Telur Desktop POS",
    "category": "web-app",
    "categoryLabel": "Business / Desktop app",
    "status": "Live",
    "statusTone": "live",
    "tiltClass": "tilt-right-1",
    "accent": "#06d6c6",
    "summary": "Offline desktop app used by Uwais Telur for sales, purchases and stock.",
    "stack": [
      "Tauri v2",
      "Rust",
      "React",
      "SQLite"
    ],
    "liveUrl": "https://naufallariff.github.io/uwais-telur-releases/",
    "liveLabel": "Release page",
    "repoUrl": "https://github.com/naufallariff/uwais-telur-releases/blob/main/docs/case-study/UI_SHOWCASE_V2.md",
    "highlights": [
      "Second development phase: December 2026, using Tauri, Rust, React and SQLite.",
      "This link opens the installer page, not a browser demo.",
      "Earlier Node.js work was a separate prototype phase. The desktop edition is shown in the public v2 UI notes."
    ],
    "images": [
      {
        "src": "media/projects/uwais-pos-v2-dashboard.png",
        "alt": "Uwais Telur desktop v2 cash flow dashboard with demo figures",
        "caption": "Tauri / Rust desktop v2. Synthetic demo data, not business results."
      },
      {
        "src": "media/projects/uwais-pos-v2-login.png",
        "alt": "Uwais Telur desktop v2 login screen",
        "caption": "Desktop v2 sign-in screen. No account details shown."
      }
    ]
  },
  {
    "id": "uwais-telur-release",
    "title": "Uwais Telur Release Site",
    "category": "landing-page",
    "categoryLabel": "Business / Release site",
    "status": "Live",
    "statusTone": "live",
    "tiltClass": "tilt-left-2",
    "accent": "#6842f5",
    "summary": "Download page for the same business, with Windows installers, release history and update notes.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Releases"
    ],
    "liveUrl": "https://naufallariff.github.io/uwais-telur-releases/",
    "liveLabel": "Visit site",
    "highlights": [
      "Lists public releases with a direct GitHub fallback.",
      "Desktop UI screenshots: v2 Tauri/Rust edition, using synthetic demo data."
    ],
    "repoUrl": "https://github.com/naufallariff/uwais-telur-releases",
    "images": [
      {
        "src": "media/projects/uwais-release.png",
        "alt": "Uwais Telur download page with Windows installer and version history",
        "caption": "Live release site overview, captured December 2026."
      }
    ]
  },
  {
    "id": "fyura-productivity",
    "title": "Fyura Productivity",
    "category": "web-app",
    "categoryLabel": "Personal project",
    "status": "Live",
    "statusTone": "live",
    "tiltClass": "tilt-right-2",
    "accent": "#ff853c",
    "summary": "A personal workspace for planning tasks and tracking time. Built as an independent project.",
    "stack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "liveUrl": "https://fyura-productivity.vercel.app/dashboard",
    "liveLabel": "View project",
    "highlights": [
      "Personal exploration, not paid or client work.",
      "A live workspace to explore task planning and time tracking."
    ],
    "repoUrl": "https://github.com/naufallariff/fyura-productivity",
    "images": [
      {
        "src": "media/projects/fyura-dashboard.png",
        "alt": "Fyura Productivity dashboard with task and time widgets",
        "caption": "Public workspace overview, captured December 2026."
      }
    ]
  }
];
