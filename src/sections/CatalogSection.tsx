import { useMemo, useState } from "react";
import { CATALOG_ITEMS, CATEGORY_TABS } from "../data/catalog";
import type { CatalogCategory, CatalogItem } from "../types/catalog";

interface CatalogSectionProps {
  onSelectProject: (item: CatalogItem) => void;
}

export function CatalogSection({ onSelectProject }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.stack.some((tech) => tech.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="space-y-8 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
            01 / SELECTED WORK
          </p>
          <h2
            id="catalog-heading"
            className="font-display-bold text-4xl sm:text-5xl font-extrabold"
          >
            Proof of work &amp; blueprints.
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="pill-focus-within flex items-center gap-2 h-11 px-3.5 rounded-xl field-control">
            <svg
              className="w-4 h-4 text-[var(--ink-secondary)] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack or project..."
              aria-label="Search catalog"
              className="w-full sm:w-48 bg-transparent text-sm focus:outline-none placeholder:text-[var(--ink-secondary)]"
            />
          </div>

          <p
            aria-live="polite"
            className="font-mono-meta text-xs tabular-nums text-[var(--ink-secondary)] self-end sm:self-center"
          >
            Showing {filteredItems.length} of {CATALOG_ITEMS.length}
          </p>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter catalog by category"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(tab.id)}
              className={`h-11 px-4 rounded-xl text-sm font-semibold focus-ring cursor-pointer transition-all ${
                isActive ? "btn-lime" : "btn-secondary"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="brutal-card rounded-3xl p-8 text-center space-y-4">
          <p className="font-display-bold text-xl font-bold">
            No matching builds found.
          </p>
          <p className="text-sm text-[var(--ink-secondary)]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="h-11 px-5 rounded-xl text-sm btn-lime focus-ring cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`brutal-card ${item.tiltClass} rounded-3xl p-6 flex flex-col justify-between gap-5`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono-meta text-[var(--ink-secondary)]">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/25"
                      style={{ backgroundColor: item.accent }}
                    />
                    {item.categoryLabel}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-mono-meta font-semibold border ${
                      item.statusTone === "live"
                        ? "bg-[#c6f32f]/25 border-[#101522] dark:border-[#c6f32f]/60"
                        : "bg-[var(--surface-subtle)] border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display-bold text-2xl font-extrabold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-meta bg-[var(--surface-subtle)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="h-11 px-4 rounded-xl text-sm btn-secondary focus-ring cursor-pointer"
                >
                  Details
                </button>
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-4 inline-flex items-center justify-center rounded-xl text-sm btn-lime focus-ring"
                  >
                    {item.liveLabel ?? "Live Demo"}
                  </a>
                ) : (
                  item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-4 inline-flex items-center justify-center rounded-xl text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink)] focus-ring"
                    >
                      GitHub
                    </a>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
