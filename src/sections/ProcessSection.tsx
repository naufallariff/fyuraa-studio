import { PROCESS_STEPS } from "../data/services";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="space-y-8 scroll-mt-24"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
          04 / PROCESS
        </p>
        <h2
          id="process-heading"
          className="font-display-bold text-4xl sm:text-5xl font-extrabold"
        >
          Three steps to launch.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROCESS_STEPS.map((item) => (
          <article
            key={item.step}
            className="brutal-card rounded-3xl p-6 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                {item.step}
              </span>
              <span
                className="w-3 h-3 rounded-full border border-black/25"
                style={{ backgroundColor: item.accent }}
              />
            </div>
            <h3 className="font-display-bold text-xl font-extrabold">
              {item.title}
            </h3>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
