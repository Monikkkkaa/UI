const items = [
  "Bespoke Software",
  "Web Platforms",
  "Mobile Apps",
  "AI Integrations",
  "Cloud Architecture",
  "Product Design",
  "Brand Systems",
  "DevOps & Scale",
];

export const Marquee = () => {
  const doubled = [...items, ...items];
  return (
    <section className="relative bg-ink text-cream py-10 border-y border-cream/10 overflow-hidden">
      <div className="marquee-track font-serif text-5xl md:text-7xl whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-12 italic">
            {item}
            <span className="text-lime not-italic font-sans text-2xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
};
