export type CatalogCategory = "all" | "web-app" | "landing-page" | "ai-agent";

export type CatalogStatus = "Live" | "Case Study" | "Template";

export type TiltClass =
  | "tilt-left-1"
  | "tilt-right-1"
  | "tilt-left-2"
  | "tilt-right-2";

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, "all">;
  categoryLabel: string;
  status: CatalogStatus;
  statusTone: "live" | "template";
  tiltClass: TiltClass;
  accent: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  highlights: string[];
  images: { src: string; alt: string; caption: string }[];
}

export interface CategoryTab {
  id: CatalogCategory;
  label: string;
}

export interface ServicePackage {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  badgeColor: string;
  featured?: boolean;
  preselectedService: "Landing Page" | "Product Catalog" | "Small Web Fix";
}

export interface CraftItem {
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
  tiltClass: TiltClass;
  spanClass: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  accent: string;
}
