import teamImg from "@/assets/team.jpg";
import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="about" className="relative bg-ink text-cream py-32 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cream/50 mb-4">— About the studio</p>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] mb-8">
              A small team<br />
              with a <em className="italic text-lime">long memory</em>.
            </h2>
            <div className="space-y-5 text-cream/75 text-base leading-relaxed max-w-xl">
              <p>
                Custom Logic Innovations was founded on a simple idea: software should feel inevitable. Like the right answer, not a clever one.
              </p>
              <p>
                We're 24 engineers, designers, and strategists working out of Bangalore and remote across the world. We pick projects we'd want to use ourselves — and we stay until they ship.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { k: "Founded", v: "2021" },
                { k: "Team", v: "24" },
                { k: "Studios", v: "BLR · Remote" },
              ].map((m) => (
                <div key={m.k} className="border-l border-cream/20 pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50">{m.k}</p>
                  <p className="font-serif text-2xl mt-1">{m.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="col-span-12 lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={teamImg} alt="Custom Logic Innovations team" loading="lazy" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cream/80">Studio · 2025</span>
                <span className="w-8 h-8 border border-cream/40 grid place-items-center text-cream">+</span>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-lime text-ink p-5 max-w-[180px] shadow-glow">
              <p className="font-serif text-2xl leading-tight italic">Hand-picked briefs only.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
