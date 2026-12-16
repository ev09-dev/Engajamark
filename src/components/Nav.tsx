import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Logotipo, Etiqueta } from "./ui";

const LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#agenda", label: "Agenda" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-rule bg-bone/92 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#topo" aria-label="EngajaSmart — início" className="shrink-0">
          <Logotipo />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.16em] text-ink2 transition-colors hover:text-ink"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-signal transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Etiqueta className="hidden text-ink2 lg:inline">128 marcas ativas</Etiqueta>
          <a
            href="https://wa.me/244952981125?text=Ol%C3%A1%2C%20quero%20uma%20consultoria%20com%20a%20EngajaSmart"
            target="_blank"
            rel="noreferrer"
            className="bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone transition-colors hover:bg-signal"
          >
            Consultoria grátis
          </a>
        </div>
      </div>

      <motion.div
        style={{ scaleX: bar, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-signal"
        aria-hidden="true"
      />
    </header>
  );
}
