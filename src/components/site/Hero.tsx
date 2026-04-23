import { motion } from "framer-motion";
import { Hero3D } from "./Hero3D";

const titleLines = ["We engineer", "digital products", "that compound."];

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen bg-gradient-hero text-cream overflow-hidden grain">
      {/* Technical grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--cream)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--cream)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* 3D layer */}
      <div className="absolute inset-0">
        <Hero3D />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-ink/50 pointer-events-none" />

      {/* Crosshair center */}
      <div aria-hidden className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
        <div className="relative w-px h-32 bg-lime/40" />
        <div className="absolute w-32 h-px bg-lime/40" />
      </div>

      {/* Side rail */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-cream/40 font-mono text-[10px] tracking-[0.4em] uppercase z-10">
        <span className="rotate-180 [writing-mode:vertical-rl]">Est. 2021 — India</span>
        <div className="w-px h-20 bg-cream/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container min-h-screen flex flex-col justify-end pb-24 pt-32">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-2 h-2 bg-lime rounded-full animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/70">
                Software · Design · AI · Cloud
              </span>
            </motion.div>

            <h1 className="font-serif text-[14vw] lg:text-[8.5vw] leading-[0.92] tracking-tight">
              {titleLines.map((line, i) => (
                <span key={i} className="reveal-line block">
                  <span style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
                    {i === 1 ? (
                      <em className="italic text-lime">{line}</em>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="col-span-12 lg:col-span-4 lg:pb-6"
          >
            <p className="text-cream/80 text-base leading-relaxed max-w-sm mb-6">
              Custom Logic Innovations is a multidisciplinary studio building bespoke web platforms, mobile apps, and intelligent systems for ambitious teams.
            </p>
            <div className="flex items-center gap-4">
              <a href="#work" className="inline-flex items-center gap-2 text-lime font-mono text-xs uppercase tracking-widest group">
                <span className="w-10 h-px bg-lime group-hover:w-16 transition-all duration-500" />
                See our work
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 font-mono text-[10px] text-cream/50 uppercase tracking-[0.3em]"
        >
          <span>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};
