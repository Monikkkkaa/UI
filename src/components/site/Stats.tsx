import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 84, suffix: "+", label: "Products shipped" },
  { value: 32, suffix: "", label: "Active clients" },
  { value: 12, suffix: "M", label: "Users served" },
  { value: 4.9, suffix: "/5", label: "Avg. NPS rating", decimals: 1 },
];

const Counter = ({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(start + (to - start) * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);

  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
};

export const Stats = () => {
  return (
    <section className="relative bg-ink text-cream py-24 border-y border-cream/10">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l border-cream/20 pl-6"
            >
              <div className="font-serif text-6xl md:text-7xl text-lime leading-none mb-3">
                <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/60">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
