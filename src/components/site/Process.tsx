import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Discover",
    duration: "Week 1–2",
    body: "Workshops, audits and stakeholder interviews. We map the problem in detail before we propose anything.",
    deliverables: ["Brief", "Audit", "Roadmap"],
  },
  {
    n: "02",
    title: "Design",
    duration: "Week 2–5",
    body: "Wireframes, prototypes and a tokenised design system. We test with real users and iterate fast.",
    deliverables: ["System", "Prototype", "Specs"],
  },
  {
    n: "03",
    title: "Build",
    duration: "Week 5–12",
    body: "Production engineering with weekly demos. You see progress every Friday — never any surprises.",
    deliverables: ["Sprints", "QA", "Demos"],
  },
  {
    n: "04",
    title: "Launch",
    duration: "Week 12+",
    body: "Phased rollout, monitoring and team training. We ship together and stay on for the long haul.",
    deliverables: ["Release", "Metrics", "Support"],
  },
];

export const Process = () => {
  return (
    <section id="process" className="relative bg-cream-deep text-ink py-32 overflow-hidden">
      {/* Subtle vertical lines */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--ink)) 1px, transparent 1px)",
          backgroundSize: "120px 100%",
        }}
      />

      <div className="container relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-24">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/60 mb-4">
              — How we work / 004
            </p>
            <h2 className="font-serif text-6xl md:text-7xl leading-[0.95]">
              A clear path<br />
              from <em className="italic text-teal">brief to ship</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:pt-8">
            <p className="text-ink/60 text-base md:text-lg leading-relaxed max-w-md lg:ml-auto">
              Four phases. Twelve weeks on average. Always senior, always shipping.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[58px] left-0 right-0 h-px bg-ink/20 hidden md:block origin-left"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-ink/10 md:bg-transparent">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-cream-deep md:bg-transparent p-6 md:p-0 md:pr-8"
              >
                {/* Number row */}
                <div className="hidden md:flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
                    {s.n}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">
                    {s.duration}
                  </span>
                </div>

                {/* Node */}
                <div className="hidden md:flex items-center mb-6">
                  <div className="relative">
                    <span className="block w-3 h-3 bg-ink rounded-full ring-4 ring-cream-deep transition-all duration-500 group-hover:bg-teal group-hover:scale-125" />
                    <span className="absolute inset-0 rounded-full bg-teal/30 scale-0 group-hover:scale-[2.5] transition-transform duration-700" />
                  </div>
                  <span className="ml-4 h-px flex-1 bg-ink/10" />
                </div>

                {/* Mobile meta */}
                <div className="md:hidden flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">{s.n}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">{s.duration}</span>
                </div>

                <h3 className="font-serif text-3xl md:text-4xl leading-tight mb-4 transition-colors duration-500 group-hover:text-teal">
                  {s.title}
                </h3>
                <p className="text-sm text-ink/70 leading-relaxed mb-6 max-w-[260px]">
                  {s.body}
                </p>

                {/* Deliverables */}
                <ul className="space-y-1.5">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/55"
                    >
                      <span className="w-3 h-px bg-ink/30" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer line */}
        <div className="mt-24 pt-8 border-t border-ink/15 flex items-center justify-between flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
          <span>Avg. engagement · 12 weeks</span>
          <span>Senior team · zero handoffs</span>
          <span>Fixed scope or retainer →</span>
        </div>
      </div>
    </section>
  );
};
