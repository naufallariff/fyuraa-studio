import { BRAND_LINKS } from "../data/services";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel text-xs font-mono-meta font-medium tracking-wide">
          <span className="h-2.5 w-2.5 rounded-full bg-[#06d6c6]" />
          <span>SMEs / Companies / Communities</span>
        </div>

        <h1
          id="hero-heading"
          className="font-display-bold text-5xl sm:text-6xl lg:text-[4.35rem] font-extrabold leading-[1.02]"
        >
          Websites that sell.
          <span className="block text-[#185be8] dark:text-[#06d6c6]">
            AI agents that work.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-xl leading-relaxed">
          I design bold landing pages and practical AI agent workflows backed by live
          deployments and open repositories.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <a
            href="#catalog"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-base btn-lime focus-ring"
          >
            <span>Explore Catalog</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#contract"
            className="inline-flex items-center justify-center h-12 px-6 rounded-xl text-base btn-secondary focus-ring"
          >
            Start a Project
          </a>
        </div>

        <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg border-t border-[var(--border-subtle)]">
          <div>
            <p className="font-display-bold text-xl sm:text-2xl font-extrabold tabular-nums">
              Live Code
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Public GitHub repos
            </p>
          </div>
          <div>
            <p className="font-display-bold text-xl sm:text-2xl font-extrabold tabular-nums">
              Web + AI
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Landing pages &amp; agents
            </p>
          </div>
          <div>
            <p className="font-display-bold text-xl sm:text-2xl font-extrabold tabular-nums">
              SME &amp; Teams
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Built for real buyers
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="card-stack-wrapper">
          <div className="card-stack-back-1" aria-hidden="true" />
          <div className="card-stack-back-2" aria-hidden="true" />

          <article className="relative z-10 ink-orbit-card rounded-[1.75rem] p-6 sm:p-8 overflow-hidden">
            <svg
              className="pointer-events-none absolute -right-14 -top-14 w-56 h-56 opacity-45 orbit-spin"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r="82"
                stroke="#06d6c6"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              <circle cx="100" cy="100" r="56" stroke="#6842f5" strokeWidth="1.5" />
              <circle cx="158" cy="42" r="6" fill="#c6f32f" />
            </svg>

            <div className="relative space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono-meta text-[#06d6c6]">
                  <span className="h-2 w-2 rounded-full bg-[#c6f32f]" />
                  Live Proof
                </span>
                <span className="text-xs font-mono-meta text-white/70">Flagship Build</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-display-bold text-2xl sm:text-3xl font-extrabold text-white">
                  Fyura Productivity
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  Full-stack workspace featuring 12-column draggable Bento grids,
                  time-block tracking, and spectrum glass tokens.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Design Tokens", "PostgreSQL"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-mono-meta text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BRAND_LINKS.fyuraLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm btn-lime focus-ring"
                >
                  Open Live App
                </a>
                <a
                  href={BRAND_LINKS.fyuraRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors focus-ring"
                >
                  View GitHub
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
