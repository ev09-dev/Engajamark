import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASOS, platformById } from "../data";
import { Etiqueta, Secao } from "./ui";

export default function Portfolio() {
  const reduce = useReducedMotion();

  return (
    <Secao id="portfolio" num="03" titulo="Portfólio">
      <div className="grid grid-cols-12 gap-x-0 gap-y-6 pb-10">
        <h2 className="exp col-span-12 text-[clamp(1.9rem,4.6vw,3.6rem)] font-black uppercase leading-[0.92] tracking-[-0.035em] md:col-span-7">
          Trabalho
          <br />
          no ar
        </h2>
        <p className="col-span-12 self-end text-[15px] leading-[1.6] text-ink2 md:col-span-4 md:col-start-9">
          Quatro contas, quatro setores, o mesmo processo. Os números vêm do relatório mensal de
          cada cliente — não de uma calculadora de marketing.
        </p>
      </div>

      <div className="border-t border-rule">
        {CASOS.map((c, i) => {
          const invert = i % 2 === 1;
          return (
            <motion.article
              key={c.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-rule py-10 md:py-14"
            >
              <div className="grid grid-cols-12 gap-x-0 gap-y-7">
                <div
                  className={`col-span-12 md:col-span-7 ${invert ? "md:order-2 md:col-start-6" : ""}`}
                >
                  <div className="relative overflow-hidden bg-panel">
                    <img
                      src={c.imagem}
                      alt={`${c.cliente} — ${c.setor}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.03]"
                    />
                    <span className="absolute left-0 top-0 bg-bone px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                      {String(i + 1).padStart(2, "0")} / {String(CASOS.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-4">
                    <Etiqueta className="text-ink2">{c.cidade}</Etiqueta>
                    <Etiqueta className="text-ink2">{c.periodo}</Etiqueta>
                  </div>
                </div>

                <div
                  className={`col-span-12 flex flex-col md:col-span-4 ${invert ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {c.redes.map((r) => {
                      const pl = platformById(r);
                      return (
                        <span
                          key={r}
                          className="flex items-center gap-1.5 border border-rule px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink2"
                        >
                          <span
                            className="h-1.5 w-1.5"
                            style={{ background: pl.color }}
                            aria-hidden="true"
                          />
                          {pl.name}
                        </span>
                      );
                    })}
                  </div>

                  <h3 className="exp mt-4 text-[clamp(1.6rem,3.2vw,2.5rem)] font-black uppercase leading-[0.95] tracking-[-0.035em]">
                    {c.cliente}
                  </h3>
                  <Etiqueta className="mt-2.5 text-signal">{c.setor}</Etiqueta>

                  <p className="mt-5 border-l-2 border-signal pl-4 text-[14.5px] leading-[1.55] text-ink">
                    {c.desafio}
                  </p>
                  <p className="mt-4 pl-4 text-[14.5px] leading-[1.55] text-ink2">{c.resposta}</p>

                  <dl className="mt-6 border-t border-rule">
                    {c.metricas.map((m) => (
                      <div
                        key={m.rotulo}
                        className="flex items-baseline justify-between gap-4 border-b border-rule py-3"
                      >
                        <dt className="exp text-[clamp(1.3rem,2.4vw,1.75rem)] font-extrabold leading-none tnum">
                          {m.valor}
                        </dt>
                        <dd className="max-w-[58%] text-right font-mono text-[10px] uppercase leading-[1.5] tracking-[0.1em] text-ink2">
                          {m.rotulo}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href="#contato"
                    className="group mt-5 inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-signal"
                  >
                    Quero um resultado assim
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.8}
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Secao>
  );
}
