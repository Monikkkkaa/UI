import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const services = [
  {
    n: "01",
    title: "Custom Software",
    body: "From internal tools to mission-critical platforms — built to fit your operations exactly.",
    tags: ["SaaS", "Internal Tools", "ERP/CRM", "Workflow Automation"],
    metric: "120+ shipped",
  },
  {
    n: "02",
    title: "Web & Mobile",
    body: "Performant React, Next.js and React Native apps with editorial design and motion.",
    tags: ["React", "Next.js", "iOS / Android", "PWA"],
    metric: "<1.2s LCP",
  },
  {
    n: "03",
    title: "AI & Data",
    body: "LLM-powered features, RAG pipelines, vector search, and analytics that earn their keep.",
    tags: ["GPT / Claude", "RAG", "Embeddings", "ML Ops"],
    metric: "40+ models",
  },
  {
    n: "04",
    title: "Cloud & DevOps",
    body: "Scalable cloud architecture on AWS / GCP — automated, observable, and cost-tuned.",
    tags: ["AWS", "Kubernetes", "CI/CD", "Observability"],
    metric: "99.99% uptime",
  },
  {
    n: "05",
    title: "Product Design",
    body: "Strategy, UX research, interface design, prototyping — design that ships and converts.",
    tags: ["UX Research", "UI Design", "Design Systems", "Prototyping"],
    metric: "200+ flows",
  },
  {
    n: "06",
    title: "3D & Motion",
    body: "WebGL experiences, brand films, and product motion that make people stop scrolling.",
    tags: ["Three.js", "WebGL", "Motion Design", "After Effects"],
    metric: "60fps always",
  },
];

const ServiceCard = ({ s, i }: { s: typeof services[0]; i: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 15 });
  const sy = useSpring(my, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative p-8 lg:p-10 border-b border-r border-ink/10 hover:bg-ink hover:text-cream transition-colors duration-700 cursor-pointer overflow-hidden"
    >
      {/* Cursor-follow glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: useTransform(
            [glowX, glowY] as never,
            ([x, y]: unknown[]) =>
              `radial-gradient(420px circle at ${x as string} ${y as string}, hsl(var(--lime) / 0.18), transparent 55%)`
          ),
        }}
      />

      {/* Faint grid lines on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--cream) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--cream) / 0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative flex items-start justify-between mb-12">
        <span className="font-mono text-[11px] tracking-[0.3em] opacity-60">{s.n} / 06</span>
        <motion.span
          animate={hovered ? { rotate: 45, scale: 1.15 } : { rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="text-2xl text-lime"
        >
          ↗
        </motion.span>
      </div>

      <h3 className="relative font-serif text-3xl lg:text-4xl mb-4 leading-tight">
        <span className="block transition-transform duration-500 group-hover:-translate-y-1">
          {s.title}
        </span>
      </h3>

      <p className="relative text-sm leading-relaxed opacity-75 mb-8 max-w-xs">{s.body}</p>

      <div className="relative flex flex-wrap gap-2 mb-6">
        {s.tags.map((t, k) => (
          <motion.span
            key={t}
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 1, y: -2 }}
            transition={{ delay: k * 0.03 }}
            className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-current/25"
          >
            {t}
          </motion.span>
        ))}
      </div>

      <div className="relative flex items-center justify-between pt-6 border-t border-current/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60">
          {s.metric}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-lime opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          Explore →
        </span>
      </div>

      {/* Lime swipe */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-smooth" />
      {/* Top corner accents */}
      <span className="absolute top-3 right-3 w-2 h-2 border-t border-r border-lime opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-lime opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export const Services = () => {
  return (
    <section id="services" className="relative bg-cream text-ink py-32 overflow-hidden">
      {/* Subtle grid background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--ink)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--ink)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container relative">
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-ink/60 mb-4"
            >
              — What we do / 002
            </motion.p>
            <h2 className="font-serif text-6xl md:text-7xl leading-[0.95]">
              Six disciplines.<br />
              <em className="italic text-teal">One studio.</em>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-lg text-ink/70 leading-relaxed">
              We don't sub-contract. Engineers, designers, and strategists work shoulder-to-shoulder on every brief — so the thinking, the craft, and the code stay in one room.
            </p>
            <div className="mt-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
              <span className="w-12 h-px bg-ink/30" />
              <span>End-to-end ownership</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/10">
          {services.map((s, i) => (
            <ServiceCard key={s.n} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
