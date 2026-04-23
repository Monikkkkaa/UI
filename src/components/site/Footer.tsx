export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream pt-20 pb-8 border-t border-cream/10">
      <div className="container">
        <div className="grid grid-cols-12 gap-10 mb-20">
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-10 h-10 grid place-items-center">
                <div className="absolute inset-0 border border-cream/30 rotate-45" />
                <div className="absolute inset-1.5 bg-lime rotate-45" />
                <span className="relative font-mono text-[11px] font-bold text-ink">CL</span>
              </div>
              <div className="leading-none">
                <p className="font-serif text-xl italic">Custom Logic</p>
                <p className="font-mono text-[10px] tracking-[0.3em] text-cream/60 uppercase">Innovations</p>
              </div>
            </div>
            <p className="font-serif text-3xl md:text-4xl italic max-w-md leading-tight">
              Software that <span className="text-lime">compounds</span>.
            </p>
          </div>

          <div className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50 mb-4">Studio</p>
            <ul className="space-y-2 text-cream/80">
              <li><a href="#about" className="link-underline">About</a></li>
              <li><a href="#work" className="link-underline">Work</a></li>
              <li><a href="#services" className="link-underline">Services</a></li>
              <li><a href="#" className="link-underline">Careers</a></li>
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50 mb-4">Connect</p>
            <ul className="space-y-2 text-cream/80">
              <li><a href="#" className="link-underline">LinkedIn</a></li>
              <li><a href="#" className="link-underline">Instagram</a></li>
              <li><a href="#" className="link-underline">Behance</a></li>
              <li><a href="#" className="link-underline">Dribbble</a></li>
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50 mb-4">Studio</p>
            <p className="text-cream/80 leading-relaxed">
              91 Springboard, Koramangala<br />
              Bangalore 560034, India
            </p>
            <p className="text-cream/60 mt-3 text-sm">
              hello@customlogic.in
            </p>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-cream/50">
          <p>© {year} Custom Logic Innovations. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse" />
              Booking Q3 2025
            </span>
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
