import { motion } from "framer-motion";
import { useState } from "react";

const capabilities = [
  {
    id: "01",
    title: "Engineering",
    desc: "Type-safe full-stack systems built for scale. Edge-rendered, observable, and shipped behind feature flags.",
    stack: ["TypeScript", "Rust", "Go", "Postgres", "Kubernetes"],
    metric: "99.99%",
    metricLabel: "Uptime SLA",
  },
  {
    id: "02",
    title: "Product Design",
    desc: "Interface systems that make complex software feel inevitable. Every pixel earns its place on the canvas.",
    stack: ["Figma", "Framer", "Design Tokens", "Motion", "WCAG 2.2"],
    metric: "0.4s",
    metricLabel: "Avg. interaction",
  },
  {
    id: "03",
    title: "AI & Data",
    desc: "Production LLM pipelines, retrieval systems and ML infrastructure. Models that earn their compute.",
    stack: ["OpenAI", "Anthropic", "PyTorch", "pgvector", "Modal"],
    metric: "+62%",
    metricLabel: "Task accuracy",
  },
  {
    id: "04",
    title: "Cloud & DevOps",
    desc: "Multi-region infrastructure with zero-downtime deploys, IaC pipelines and continuous compliance.",
    stack: ["AWS", "Terraform", "Cloudflare", "GitHub Actions", "Datadog"],
    metric: "12×",
    metricLabel: "Deploy velocity",
  },
];

export const Capabilities = () => {
  const [active, setActive] = useState(0);
  const item = capabilities[active];

  return (
    <section id="capabilities" className="relative bg-ink text-cream py-32 overflow-hidden">
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--cream)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--cream)) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />
      {/* Soft radial */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--lime) / 0.08), transparent 70%)",
        }}
      />

      <div className="container relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-cream/50 mb-4"
            >
              — Capabilities / 003
            </motion.p>
            <h2 className="font-serif text-6xl md:text-7xl leading-[0.95]">
              What we do<br />
              <em className="italic text-lime">exceptionally well.</em>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:pt-8">
            <p className="text-cream/60 text-base md:text-lg leading-relaxed max-w-md lg:ml-auto">
              Four disciplines, one studio. We compose teams around the problem — never the org chart.
            </p>
          </div>
        </div>

        {/* Interactive panel */}
        <div className="grid grid-cols-12 gap-px bg-cream/10 border border-cream/10">
          {/* Left: tabs */}
          <div className="col-span-12 lg:col-span-5 bg-ink">
            {capabilities.map((c, i) => {
              const isActive = active === i;
              return (
                <button
                  key={c.id}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group w-full text-left px-8 py-8 border-b border-cream/10 last:border-b-0 transition-colors duration-500 relative ${
                    isActive ? "bg-cream/[0.03]" : "hover:bg-cream/[0.02]"
                  }`}
                >
                  {/* Active indicator */}
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-lime origin-top transition-transform duration-500 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-baseline gap-5 min-w-0">
                      <span className="font-mono text-xs text-cream/40 tracking-widest">
                        {c.id}
                      </span>
                      <span
                        className={`font-serif text-3xl md:text-4xl transition-colors duration-500 ${
                          isActive ? "text-cream" : "text-cream/50"
                        }`}
                      >
                        {c.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-xs transition-all duration-500 ${
                        isActive ? "text-lime translate-x-0 opacity-100" : "text-cream/30 -translate-x-2 opacity-0"
                      }`}
                    >
                      ●
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: detail */}
          <div className="col-span-12 lg:col-span-7 bg-ink relative min-h-[440px]">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="p-10 md:p-14 h-full flex flex-col"
            >
              {/* Top meta */}
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40 mb-12">
                <span>Discipline / {item.id}</span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse" />
                  Live
                </span>
              </div>

              {/* Description */}
              <p className="font-serif text-2xl md:text-3xl leading-[1.3] text-cream mb-12 max-w-xl">
                {item.desc}
              </p>

              {/* Stack chips */}
              <div className="mb-12">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40 mb-4">
                  — Toolkit
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs text-cream/80 px-3 py-1.5 border border-cream/15 hover:border-lime/40 hover:text-lime transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metric */}
              <div className="mt-auto pt-8 border-t border-cream/10 flex items-end justify-between gap-6">
                <div>
                  <p className="font-serif text-5xl md:text-6xl text-lime leading-none">
                    {item.metric}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/50 mt-3">
                    {item.metricLabel}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-cream/70 hover:text-lime transition-colors"
                >
                  Start a brief
                  <span className="w-8 h-px bg-cream/30 group-hover:bg-lime group-hover:w-12 transition-all duration-500" />
                  →
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer line */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex items-center justify-between flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40">
          <span>Built in India · Shipped worldwide</span>
          <span>SOC2 · ISO 27001 · GDPR</span>
          <span>Available Q3 2025 →</span>
        </div>
      </div>
    </section>
  );
};
