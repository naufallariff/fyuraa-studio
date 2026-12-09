import { useEffect, useRef } from "react";
import type { CatalogItem } from "../types/catalog";

interface ProjectModalProps {
  item: CatalogItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-3xl brutal-card p-6 sm:p-8 space-y-6 bg-[var(--surface-solid)]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 rounded-full border border-black/30"
                style={{ backgroundColor: item.accent }}
              />
              <span className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                {item.categoryLabel} / {item.status}
              </span>
            </div>
            <h3
              id="modal-project-title"
              className="font-display-bold text-2xl sm:text-3xl font-extrabold"
            >
              {item.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-11 w-11 shrink-0 inline-flex items-center justify-center rounded-xl btn-secondary focus-ring cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {item.summary}
        </p>

        <div className="space-y-2.5">
          <h4 className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
            Key Highlights
          </h4>
          <ul className="space-y-2 text-sm">
            {item.highlights.map((hl) => (
              <li key={hl} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono-meta bg-[var(--surface-subtle)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-5 rounded-xl text-sm btn-lime focus-ring"
            >
              {item.liveLabel ?? "Open Live Demo"}
            </a>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-5 rounded-xl text-sm btn-secondary focus-ring"
            >
              Inspect GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
