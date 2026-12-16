import { motion, useReducedMotion } from "framer-motion";
import { Etiqueta } from "./ui";

const NUMEROS = [
  { v: "128", l: "marcas ativas", d: "em 11 setores" },
  { v: "4.800", l: "peças publicadas", d: "ao longo de 2025" },
  { v: "5", l: "redes em um painel", d: "FB · IG · TT · IN · X" },
  { v: "92%", l: "retenção anual", d: "contratos renovados" },
];

export default function Prova() {
  const reduce = useReducedMotion();

  return (
    <section className="relative bg-ink text-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-bone/20 pb-5">
          <Etiqueta className="text-signal">Resultados 2025</Etiqueta>
          <Etiqueta className="text-bone/60">Auditoria independente · base fev/26</Etiqueta>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pt-10 md:grid-cols-4 md:gap-x-10">
          {NUMEROS.map((n, i) => (
            <motion.div
              key={n.l}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-bone/25 pt-4"
            >
              <div className="exp text-[clamp(2.4rem,6vw,4.6rem)] font-black leading-[0.86] tracking-[-0.04em] tnum">
                {n.v}
              </div>
              <div className="mt-3 font-mono text-[10.5px] uppercase leading-[1.5] tracking-[0.14em] text-bone">
                {n.l}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/50">
                {n.d}
              </div>
            </motion.div>
          ))}
        </div>

        <figure className="mt-16 grid grid-cols-12 gap-x-0 gap-y-6 md:mt-24">
          <div className="col-span-12 md:col-span-2">
            <Etiqueta className="text-bone/50">Depoimento</Etiqueta>
          </div>
          <blockquote className="col-span-12 md:col-span-9 md:col-start-4">
            <p className="font-serif text-[clamp(1.5rem,3.4vw,2.75rem)] italic leading-[1.22] tracking-[-0.01em] text-bone">
              <span className="text-signal">“</span>Em três meses a EngajaSmart transformou nosso
              Instagram num canal de vendas. A grade nunca falha e o relatório é o único que meu
              sócio lê inteiro.<span className="text-signal">”</span>
            </p>
            <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-bone/20 pt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-bone/70">
              <span className="text-bone">Renata Coelho</span>
              <span>Sócia-fundadora · Café Serra Alta</span>
              <span className="text-signal">Instagram + TikTok + Facebook</span>
            </figcaption>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
