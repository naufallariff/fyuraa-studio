import { useState } from "react";
import type { Theme } from "../hooks/useTheme";

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#catalog", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#capabilities", label: "Craft" },
  { href: "#process", label: "Process" },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-panel border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 min-h-[44px] pr-2 rounded-xl focus-ring"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#101522] border-2 border-[#101522] dark:border-white/30">
            <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="11" stroke="#06d6c6" strokeWidth="2.2" />
              <circle cx="16" cy="16" r="6" stroke="#6842f5" strokeWidth="2.2" />
              <circle cx="24" cy="9" r="3.2" fill="#c6f32f" />
            </svg>
          </span>
          <span className="font-display-bold text-lg font-extrabold tracking-tight">
            Fyuraa Studio
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 min-h-[44px] inline-flex items-center text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] rounded-xl focus-ring transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="h-11 w-11 inline-flex items-center justify-center rounded-xl btn-secondary focus-ring cursor-pointer"
          >
            {theme === "dark" ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="#contract"
            className="hidden sm:inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm btn-lime focus-ring"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="md:hidden h-11 w-11 inline-flex items-center justify-center rounded-xl btn-secondary focus-ring cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-subtle)] px-4 py-3 space-y-1 bg-[var(--surface-solid)]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold focus-ring"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contract"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm btn-lime focus-ring"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
