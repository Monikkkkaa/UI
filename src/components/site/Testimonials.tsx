import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "They didn't just deliver a product — they re-shaped how our team thinks about software. Three months in, our ops cycle dropped 40%.",
    name: "Aarav Mehta",
    role: "VP Engineering",
    company: "Finlytics",
  },
  {
    quote:
      "The motion work alone got us featured. Underneath the polish is rock-solid engineering. Best agency relationship we've had.",
    name: "Sara Lindqvist",
    role: "Head of Product",
    company: "Northbank",
  },
  {
    quote:
      "Custom Logic feels like an in-house team that just happens to be better than ours. We've extended every contract since.",
    name: "Daniel Owusu",
    role: "Founder",
    company: "Cortex AI",
  },
];

export const Testimonials = () => {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="relative bg-cream text-ink py-32 overflow-hidden">
      {/* Soft grain wash */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--teal) / 0.06), transparent 60%)",
        }}
      />

      <div className="container relative">
        {/* Header strip */}
        <div className="flex items-end justify-between mb-20 flex-wrap gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/60 mb-4">
              — Voices / 005
            </p>
            <h2 className="font-serif text-6xl md:text-7xl leading-[0.92]">
              What clients say<br />
              <em className="italic text-teal">after the launch.</em>
            </h2>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
            <span className="w-10 h-px bg-ink/30" />
            <span>{testimonials.length} stories</span>
          </div>
        </div>

        {/* Quote stage */}
        <div className="relative border-t border-b border-ink/15 py-16 md:py-24 mb-12">
          {/* Big quote mark */}
          <span
            aria-hidden
            className="absolute -top-2 left-0 font-serif text-[180px] md:text-[240px] leading-none text-teal/15 select-none pointer-events-none"
          >
            “
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-5xl"
            >
              <blockquote className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.15] text-balance text-ink">
                {t.quote}
              </blockquote>

              <div className="mt-12 flex items-center gap-6">
                <span className="w-12 h-px bg-ink" />
                <div>
                  <p className="font-serif text-xl md:text-2xl">{t.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/60 mt-1.5">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between flex-wrap gap-6">
          <div className="flex items-center gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                onClick={() => setActive(i)}
                className="group flex items-center gap-3 px-3 py-2"
                aria-label={`Show testimonial from ${item.name}`}
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    active === i ? "w-16 bg-ink" : "w-8 bg-ink/25 group-hover:bg-ink/50"
                  }`}
                />
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.3em] transition-colors ${
                    active === i ? "text-ink" : "text-ink/40 group-hover:text-ink/70"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink/70 hover:bg-ink hover:text-cream hover:border-ink transition-all duration-500"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <button
              onClick={() => setActive((active + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink/70 hover:bg-ink hover:text-cream hover:border-ink transition-all duration-500"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
