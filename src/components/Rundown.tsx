import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BLOCOS, LANE_END, LANE_START, platformById, type PlatformId } from "../data";
import { Etiqueta } from "./ui";

const LANES: PlatformId[] = ["instagram", "tiktok", "facebook", "linkedin", "x"];
const SPAN = LANE_END - LANE_START;
const pct = (h: number) => ((h - LANE_START) / SPAN) * 100;
const HOURS = Array.from({ length: SPAN / 2 + 1 }, (_, i) => LANE_START + i * 2);

const hhmm = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export default function Rundown() {
  const reduce = useReducedMotion();
  const lineRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduce) {
      const p = pct(12);
      if (lineRef.current) lineRef.current.style.left = `${p}%`;
      if (clockRef.current) clockRef.current.textContent = "12:00";
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      const p = ((t - t0) / 44000) % 1;
      if (lineRef.current) lineRef.current.style.left = `${p * 100}%`;
      if (clockRef.current) clockRef.current.textContent = hhmm(LANE_START + p * SPAN);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <div className="border-y border-rule bg-panel/45">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-8">
        <div className="flex items-center gap-4">
          <Etiqueta className="text-ink">Grade de publicação</Etiqueta>
          <Etiqueta className="text-ink2/80">
            17 peças · 5 faixas · <span className="hidden sm:inline">arraste para o lado →</span>
            <span className="sm:hidden">06:00–22:00</span>
          </Etiqueta>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="blip h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          <Etiqueta className="text-signal">No ar agora</Etiqueta>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="relative min-w-[760px]">
          {/* eixo de horas */}
          <div className="grid grid-cols-[76px_1fr] border-b border-rule">
            <div className="border-r border-rule px-3 py-2">
              <Etiqueta className="text-ink2/70">Hora</Etiqueta>
            </div>
            <div className="relative h-8">
              {HOURS.map((h, i) => (
                <span
                  key={h}
                  className={`absolute top-1/2 -translate-y-1/2 font-mono text-[10px] tnum text-ink2 ${
                    i === 0
                      ? "left-3"
                      : i === HOURS.length - 1
                        ? "right-3"
                        : "left-3 -translate-x-1/2"
                  }`}
                  style={i > 0 && i < HOURS.length - 1 ? { left: `${pct(h)}%` } : undefined}
                >
                  {hhmm(h)}
                </span>
              ))}
            </div>
          </div>

          {/* faixas por plataforma */}
          {LANES.map((lane, i) => {
            const p = platformById(lane);
            const blocos = BLOCOS.filter((b) => b.lane === lane);
            return (
              <motion.div
                key={lane}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-[76px_1fr] border-b border-rule last:border-b-0"
              >
                <div className="flex flex-col justify-center gap-1 border-r border-rule px-3 py-2">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 shrink-0"
                      style={{ background: p.color }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink">
                      {p.short}
                    </span>
                  </span>
                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink2 lg:block">
                    {p.name}
                  </span>
                </div>

                <div className="hairline relative h-14 overflow-hidden">
                  {blocos.map((b) => {
                    const x = pct(b.h);
                    const flip = x > 60;
                    return (
                      <span
                        key={`${b.h}-${b.label}`}
                        className={`absolute top-2.5 bottom-2.5 flex max-w-[46%] items-center gap-2 border border-rule bg-bone px-2 transition-colors duration-200 hover:border-ink ${
                          flip ? "justify-end" : ""
                        }`}
                        style={
                          flip
                            ? { right: `${100 - x}%` }
                            : { left: `${x}%` }
                        }
                        title={`${hhmm(b.h)} · ${p.name} · ${b.label}`}
                      >
                        <span
                          className="h-3.5 w-[3px] shrink-0"
                          style={{ background: p.color }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 truncate font-mono text-[10px] leading-none text-ink">
                          {b.label}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}

          {/* linha do "agora" */}
          <div
            className="pointer-events-none absolute inset-y-0 left-[76px] right-0 overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="absolute inset-y-0 w-px bg-signal"
              style={{ left: "0%" }}
            >
              <span className="absolute -left-[3.5px] top-0 h-1.5 w-1.5 bg-signal" />
              <span
                ref={clockRef}
                className="absolute left-2 top-1.5 bg-signal px-1 py-0.5 font-mono text-[10px] font-medium tnum leading-none text-bone"
              >
                06:00
              </span>
              <span className="absolute -left-[3.5px] bottom-0 h-1.5 w-1.5 bg-signal" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
