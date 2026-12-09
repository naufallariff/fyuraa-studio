import { SERVICE_PACKAGES } from "../data/services";
import type { ServicePackage } from "../types/catalog";

interface ServicesSectionProps {
  onSelectService: (service: ServicePackage["preselectedService"]) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="space-y-10 scroll-mt-24"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
          02 / SERVICES
        </p>
        <h2
          id="services-heading"
          className="font-display-bold text-4xl sm:text-5xl font-extrabold"
        >
          Clear scope. Built to ship.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
        {SERVICE_PACKAGES.map((pkg) => {
          const cardBody = (
            <article
              className={`h-full rounded-[1.75rem] p-7 flex flex-col justify-between gap-6 ${
                pkg.featured
                  ? "relative z-10 ink-orbit-card"
                  : "brutal-card"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-meta text-xs uppercase tracking-wider ${
                      pkg.featured
                        ? "text-[#06d6c6]"
                        : "text-[var(--ink-secondary)]"
                    }`}
                  >
                    {pkg.eyebrow}
                  </span>
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/30"
                    style={{ backgroundColor: pkg.badgeColor }}
                  />
                </div>

                <h3 className="font-display-bold text-2xl sm:text-3xl font-extrabold">
                  {pkg.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    pkg.featured
                      ? "text-white/80"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  {pkg.description}
                </p>

                <ul className="space-y-2.5 text-sm pt-2">
                  {pkg.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: pkg.badgeColor }}
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contract"
                onClick={() => onSelectService(pkg.preselectedService)}
                className={`h-11 px-5 inline-flex items-center justify-center rounded-xl text-sm focus-ring ${
                  pkg.featured ? "btn-lime" : "btn-secondary"
                }`}
              >
                Select {pkg.preselectedService}
              </a>
            </article>
          );

          if (pkg.featured) {
            return (
              <div key={pkg.id} className="card-stack-wrapper">
                <div className="card-stack-back-1" aria-hidden="true" />
                <div className="card-stack-back-2" aria-hidden="true" />
                {cardBody}
              </div>
            );
          }

          return <div key={pkg.id}>{cardBody}</div>;
        })}
      </div>
    </section>
  );
}
