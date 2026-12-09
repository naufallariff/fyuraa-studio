import { CRAFT_ITEMS } from "../data/services";

export function CraftSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="space-y-8 scroll-mt-24"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
          03 / CRAFT
        </p>
        <h2
          id="capabilities-heading"
          className="font-display-bold text-4xl sm:text-5xl font-extrabold"
        >
          Engineering discipline underneath.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        {CRAFT_ITEMS.map((item) => (
          <article
            key={item.title}
            className={`${item.spanClass} brutal-card ${item.tiltClass} rounded-3xl p-7 space-y-3`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-3 h-3 rounded-full border border-black/25"
                style={{ backgroundColor: item.accent }}
              />
              <span className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                {item.eyebrow}
              </span>
            </div>
            <h3 className="font-display-bold text-2xl font-extrabold">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
