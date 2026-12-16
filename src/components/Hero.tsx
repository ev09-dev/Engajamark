import { motion, useReducedMotion } from "framer-motion";
import { CONTATO } from "../data";
import { Botao, Etiqueta } from "./ui";
import Rundown from "./Rundown";

const WA = `https://wa.me/${CONTATO.whatsappRaw}?text=${encodeURIComponent(
  "Olá, quero uma consultoria de redes sociais com a EngajaSmart",
)}`;
const MAIL = `mailto:${CONTATO.email}?subject=${encodeURIComponent(
  "Consultoria — gestão de redes sociais",
)}`;

const FACTS = [
  { v: "128", l: "marcas ativas" },
  { v: "4.800", l: "peças publicadas em 2025" },
  { v: "92%", l: "retenção de clientes" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <header id="topo" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <motion.div
          {...rise(0)}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule py-4"
        >
          <Etiqueta className="text-signal">Estúdio de gestão de redes sociais</Etiqueta>
          <Etiqueta className="hidden text-ink2 sm:inline">Seg–Sex · 09:00–18:00</Etiqueta>
        </motion.div>

        <div className="grid grid-cols-12 pt-10 md:pt-16">
          <motion.h1
            {...rise(0.05)}
            className="exp col-span-12 text-[clamp(2.3rem,8.6vw,7.4rem)] font-black uppercase leading-[0.85] tracking-[-0.04em] lg:col-span-10"
          >
            <span className="block">
              Sua marca{" "}
              <em className="font-serif text-[1.06em] font-normal normal-case italic tracking-[-0.01em] text-signal">
                no ar
              </em>
              ,
            </span>
            <span className="block">sete dias</span>
            <span className="block">por semana</span>
          </motion.h1>

          <motion.div
            {...rise(0.2)}
            className="col-span-12 flex items-end pt-7 lg:col-span-2 lg:justify-end lg:pb-3"
          >
            <p className="font-mono text-[10px] uppercase leading-[2.2] tracking-[0.24em] text-ink2 lg:text-right">
              Pesquisar
              <br />
              Criar
              <br />
              <span className="text-signal">Agendar</span>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-12 pb-12 pt-10 md:pt-14">
          <motion.div {...rise(0.28)} className="col-span-12 md:col-span-7 lg:col-span-6">
            <p className="max-w-[54ch] text-[16.5px] leading-[1.55] text-ink2 md:text-[19px]">
              Pesquisa de pauta, produção de conteúdo e uma grade de publicação que nunca fica
              vazia.{" "}
              <strong className="font-semibold text-ink">
                Facebook, Instagram, TikTok, LinkedIn e X
              </strong>{" "}
              sob um único painel — com aprovação em um clique e relatório todo dia 1º.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={WA}>Falar no WhatsApp</Botao>
              <Botao href={MAIL} variant="outline">
                {CONTATO.email}
              </Botao>
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.16em] text-ink2">
              Consultoria de 30 min, sem custo · resposta em até 10 min no WhatsApp
            </p>
          </motion.div>

          <motion.div
            {...rise(0.36)}
            className="col-span-12 mt-10 border-t border-rule pt-6 md:col-span-5 md:mt-0 md:border-t-0 md:pt-0 lg:col-span-4 lg:col-start-9"
          >
            <Etiqueta className="text-ink2">Em números</Etiqueta>
            <ul className="mt-4">
              {FACTS.map((f) => (
                <li
                  key={f.l}
                  className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5"
                >
                  <span className="exp text-[26px] font-extrabold leading-none tnum text-ink">
                    {f.v}
                  </span>
                  <span className="max-w-[60%] text-right font-mono text-[10px] uppercase leading-[1.5] tracking-[0.14em] text-ink2">
                    {f.l}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <Rundown />
    </header>
  );
}
