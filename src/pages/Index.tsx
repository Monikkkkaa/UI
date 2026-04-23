import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { Capabilities } from "@/components/site/Capabilities";
import { Stats } from "@/components/site/Stats";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { About } from "@/components/site/About";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Custom Logic Innovations — Bespoke Software, Design & AI Studio";
    const setMeta = (name: string, content: string) => {
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", name);
        document.head.appendChild(m);
      }
      m.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Custom Logic Innovations is a multidisciplinary software studio building bespoke web platforms, mobile apps, AI products and cloud systems for ambitious teams."
    );
  }, []);

  return (
    <main className="bg-cream text-ink overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Capabilities />
      <Stats />
      <Process />
      <Testimonials />
      <About />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;
