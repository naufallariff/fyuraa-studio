import { lazy, Suspense, useState } from "react";
import { BackdropOrbit } from "./components/BackdropOrbit";
import { Header } from "./components/Header";
import { useTheme } from "./hooks/useTheme";
import { CatalogSection } from "./sections/CatalogSection";
import { ContractSection } from "./sections/ContractSection";
import { CraftSection } from "./sections/CraftSection";
import { HeroSection } from "./sections/HeroSection";
import { ProcessSection } from "./sections/ProcessSection";
import { ServicesSection } from "./sections/ServicesSection";
import type { CatalogItem, ServicePackage } from "./types/catalog";

const ProjectModal = lazy(() =>
  import("./components/ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<CatalogItem | null>(
    null
  );
  const [selectedService, setSelectedService] =
    useState<ServicePackage["preselectedService"]>("Landing Page");

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <BackdropOrbit />
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-24 sm:space-y-32">
        <HeroSection />
        <CatalogSection onSelectProject={setSelectedProject} />
        <ServicesSection onSelectService={setSelectedService} />
        <CraftSection />
        <ProcessSection />
        <ContractSection selectedService={selectedService} />
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-meta text-[var(--ink-secondary)]">
          <p>Fyuraa / Web Engineering &amp; AI Agents Setup</p>
          <p>Built with Vite, React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </footer>

      <Suspense fallback={null}>
        <ProjectModal
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
    </div>
  );
}

export default App;
