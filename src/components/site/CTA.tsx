import { motion } from "framer-motion";

export const CTA = () => {
  return (
    <section id="contact" className="relative bg-lime text-ink py-32 overflow-hidden">
      {/* Big floating type bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="font-serif text-[35vw] italic text-ink/[0.08] leading-none select-none">hello.</span>
      </div>

      <div className="container relative">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/70 mb-6">— Let's build</p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-6xl md:text-9xl leading-[0.9] tracking-tight"
            >
              Have a brief?<br />
              <em className="italic">Send it.</em>
            </motion.h2>
            <p className="mt-8 text-lg text-ink/80 max-w-xl leading-relaxed">
              We respond within 24 hours. Most projects start with a 30-minute call to understand fit, scope, and timing.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:pt-12 space-y-6">
            <a href="mailto:hello@customlogic.in" className="block group">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2">Email</p>
              <p className="font-serif text-3xl link-underline">hello@customlogic.in</p>
            </a>
            <a href="tel:+919999999999" className="block group">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2">Phone</p>
              <p className="font-serif text-3xl link-underline">+91 99999 99999</p>
            </a>
            <a href="#" className="inline-flex items-center gap-3 mt-4 px-6 py-4 bg-ink text-lime font-mono text-xs uppercase tracking-widest hover:bg-ink-soft transition-colors group">
              Book a call
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
