import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-smooth ${
        scrolled ? "bg-ink/80 backdrop-blur-md py-3 border-b border-cream/10" : "py-6"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-cream group">
          <div className="relative w-9 h-9 grid place-items-center">
            <div className="absolute inset-0 border border-cream/30 group-hover:border-lime transition-colors duration-500 rotate-45" />
            <div className="absolute inset-1.5 bg-lime group-hover:scale-110 transition-transform duration-500 rotate-45" />
            <span className="relative font-mono text-[10px] font-bold text-ink rotate-0">CL</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg italic">Custom Logic</span>
            <span className="font-mono text-[9px] tracking-[0.3em] text-cream/60 uppercase">Innovations</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline text-sm text-cream/80 hover:text-cream transition-colors font-mono uppercase tracking-wider">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-lime text-ink font-mono text-xs uppercase tracking-widest hover:bg-lime-glow transition-colors duration-300 group">
          Start a project
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-cream w-10 h-10 grid place-items-center" aria-label="Menu">
          <div className="space-y-1.5">
            <span className={`block w-6 h-px bg-cream transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block w-6 h-px bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-cream transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-ink border-t border-cream/10"
          >
            <div className="container py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-cream font-serif text-2xl">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
