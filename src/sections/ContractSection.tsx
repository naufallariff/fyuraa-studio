import { useEffect, useState } from "react";
import { BRAND_LINKS } from "../data/services";
import type { ServicePackage } from "../types/catalog";

interface ContractSectionProps {
  selectedService: ServicePackage["preselectedService"];
}

export function ContractSection({ selectedService }: ContractSectionProps) {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [segment, setSegment] = useState("SME / UMKM");
  const [service, setService] = useState<string>(selectedService);
  const [goals, setGoals] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const handleCopyBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !goals.trim()) {
      setError("Please fill in your name, email, and project goals.");
      return;
    }
    setError("");

    const brief = [
      "FYURAA PROJECT INQUIRY",
      `Name: ${name.trim()}`,
      `Organization: ${org.trim() || "Independent"}`,
      `Email: ${email.trim()}`,
      `Segment: ${segment}`,
      `Service: ${service}`,
      `Goals: ${goals.trim()}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setError("Could not access clipboard. Please copy your details manually.");
    }
  };

  return (
    <section
      id="contract"
      aria-labelledby="contract-heading"
      className="scroll-mt-24"
    >
      <div className="card-stack-wrapper">
        <div className="card-stack-back-1" aria-hidden="true" />
        <div className="card-stack-back-2" aria-hidden="true" />

        <div className="relative z-10 ink-orbit-card rounded-[1.75rem] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-meta text-xs uppercase tracking-widest text-[#06d6c6]">
              05 / CONTRACT STUDIO
            </p>
            <h2
              id="contract-heading"
              className="font-display-bold text-3xl sm:text-4xl font-extrabold text-white"
            >
              Ready to build something real?
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Copy a brief, then send it to naufalarif09@gmail.com. This form copies text only; it does not send a message.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:naufalarif09@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 inline-flex items-center justify-center rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors focus-ring"
              >
                Email Naufal
              </a>
              <a
                href={BRAND_LINKS.personalPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 inline-flex items-center justify-center rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-colors focus-ring"
              >
                Naufal Portfolio
              </a>
            </div>
          </div>

          <form
            onSubmit={handleCopyBrief}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-6"
            noValidate
          >
            <div className="space-y-1.5">
              <label htmlFor="client-name" className="text-xs font-mono-meta text-white/80">
                Your Name *
              </label>
              <input
                id="client-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full h-11 px-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="client-org" className="text-xs font-mono-meta text-white/80">
                Business / Community
              </label>
              <input
                id="client-org"
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Optional"
                className="w-full h-11 px-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="client-email" className="text-xs font-mono-meta text-white/80">
                Work Email *
              </label>
              <input
                id="client-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full h-11 px-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="client-segment" className="text-xs font-mono-meta text-white/80">
                Segment
              </label>
              <select
                id="client-segment"
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              >
                <option value="SME / UMKM">SME / UMKM</option>
                <option value="Company">Company</option>
                <option value="Community">Community</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="client-service" className="text-xs font-mono-meta text-white/80">
                Service Needed
              </label>
              <select
                id="client-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              >
                <option value="Landing Page">Landing Page</option>
                <option value="Product Catalog">Product Catalog</option>
                <option value="Small Web Fix">Small Web Fix</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="client-goals" className="text-xs font-mono-meta text-white/80">
                Project Goals *
              </label>
              <textarea
                id="client-goals"
                rows={3}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Briefly describe your offer, audience, and target timeline..."
                className="w-full p-3.5 rounded-xl bg-[#182034] text-white border border-white/25 text-sm focus-ring"
              />
            </div>

            {error && (
              <p className="sm:col-span-2 text-xs font-mono-meta text-[#ff853c]" role="alert">
                {error}
              </p>
            )}

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="h-11 px-6 rounded-xl text-sm btn-lime focus-ring cursor-pointer"
              >
                {copied ? "Brief Copied to Clipboard!" : "Copy Scope Brief"}
              </button>
              <span className="text-xs font-mono-meta text-white/60">
                Copy only. Send the brief by email.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
