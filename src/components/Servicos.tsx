import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, PenLine, Radar } from "lucide-react";
import { Etiqueta, Secao } from "./ui";

const SERVICOS = [
  {
    num: "01",
    verbo: "Procurar",
    titulo: "Escuta, dados e pauta",
    Icon: Radar,
    desc: "Monitoramos tendências, concorrentes, hashtags e sons em alta. Mapeamos o calendário editorial e as datas que realmente movem o seu público — antes que a concorrência publique.",
    entregas: ["Radar semanal de pautas", "Mapa de concorrentes", "Calendário editorial de 12 meses"],
    meta: "500",
    metaRotulo: "perfis auditados por mês",
  },
  {
    num: "02",
    verbo: "Criar",
    titulo: "Produção com assinatura",
    Icon: PenLine,
    desc: "Roteiro, captação, design e copy adaptados a cada rede. O mesmo tema vira Reel, carrossel, thread e artigo sem perder a voz da marca nem o ritmo do feed.",
    entregas: ["24 a 60 peças por mês", "Roteiros para Reels e TikTok", "Kit de design e templates"],
    meta: "3 dias",
    metaRotulo: "do briefing ao lote aprovado",
  },
  {
    num: "03",
    verbo: "Agendar",
    titulo: "Programação e resposta",
    Icon: CalendarCheck,
    desc: "Grade semanal com os melhores horários de cada rede, aprovação em um clique, gestão de comentários e mensagens em até 10 minutos e relatório mensal com o que moveu o negócio.",
    entregas: ["Publicação nas 5 redes", "Aprovação em 1 clique", "Relatório mensal de resultado"],
    meta: "10 min",
    metaRotulo: "tempo médio de resposta",
  },
];

export default function Servicos() {
  const reduce = useReducedMotion();

  return (
    <Secao id="servicos" num="01" titulo="Serviços">
      <div className="grid grid-cols-12 gap-x-0 gap-y-6 pb-10 md:pb-14">
        <h2 className="exp col-span-12 text-[clamp(1.9rem,4.6vw,3.6rem)] font-black uppercase leading-[0.92] tracking-[-0.035em] md:col-span-7">
          Três movimentos,
          <br />
          uma rotina semanal
        </h2>
        <p className="col-span-12 self-end text-[15px] leading-[1.6] text-ink2 md:col-span-4 md:col-start-9">
          Nada de postar por postar. Cada peça nasce de uma pesquisa e termina em um horário
          calculado — o ciclo se repete toda semana, com o mesmo time cuidando das cinco redes.
        </p>
      </div>

      <div className="border-t border-rule">
        {SERVICOS.map((s, i) => (
          <motion.article
            key={s.num}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group -mx-4 border-b border-rule px-4 py-8 transition-colors duration-300 hover:bg-panel md:py-10"
          >
            <div className="grid grid-cols-12 gap-x-6 gap-y-5">
              <div className="col-span-12 flex items-center gap-4 md:col-span-1 md:block">
                <Etiqueta className="text-signal">{s.num}</Etiqueta>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink2 md:mt-3 md:block">
                  {s.verbo}
                </span>
              </div>

              <div className="col-span-12 md:col-span-4">
                <div className="flex items-start gap-3">
                  <s.Icon
                    className="mt-1 h-4 w-4 shrink-0 text-signal transition-transform duration-300 group-hover:rotate-[-8deg]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="exp text-[clamp(1.4rem,2.6vw,2.1rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em]">
                    {s.titulo}
                  </h3>
                </div>
              </div>

              <div className="col-span-12 md:col-span-4">
                <p className="text-[15px] leading-[1.6] text-ink2">{s.desc}</p>
              </div>

              <div className="col-span-12 md:col-span-3">
                <ul className="space-y-2">
                  {s.entregas.map((e) => (
                    <li
                      key={e}
                      className="flex items-baseline gap-2 font-mono text-[11px] leading-[1.5] text-ink"
                    >
                      <span className="text-signal" aria-hidden="true">
                        →
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-baseline gap-2.5 border-t border-rule pt-4">
                  <span className="exp text-[22px] font-extrabold leading-none tnum">{s.meta}</span>
                  <span className="font-mono text-[9px] uppercase leading-[1.4] tracking-[0.14em] text-ink2">
                    {s.metaRotulo}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Secao>
  );
}
