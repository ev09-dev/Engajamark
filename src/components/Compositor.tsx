import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bookmark,
  CalendarPlus,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Search,
  Send,
  Share2,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { PAUTAS, PLATFORMS, VARIACOES, platformById, type PlatformId } from "../data";
import { Etiqueta, Secao } from "./ui";

const DIAS = [
  { k: "Seg", d: "14" },
  { k: "Ter", d: "15" },
  { k: "Qua", d: "16" },
  { k: "Qui", d: "17" },
  { k: "Sex", d: "18" },
  { k: "Sáb", d: "19" },
  { k: "Dom", d: "20" },
];
const HORAS = ["07:30", "12:00", "16:00", "19:30", "21:00"];

type Item = { id: string; platform: PlatformId; dia: number; hora: string; resumo: string };

const CONTA = { nome: "Café Serra Alta", handle: "@serraalta.cafe" };

export default function Compositor() {
  const reduce = useReducedMotion();
  const [busca, setBusca] = useState("");
  const [pauta, setPauta] = useState<string | null>(PAUTAS[0].titulo);
  const [platform, setPlatform] = useState<PlatformId>("instagram");
  const [texto, setTexto] = useState(VARIACOES.instagram[0]);
  const [varIdx, setVarIdx] = useState(0);
  const [dia, setDia] = useState(3);
  const [hora, setHora] = useState("19:30");
  const [agenda, setAgenda] = useState<Item[]>([
    { id: "seed-1", platform: "instagram", dia: 1, hora: "12:00", resumo: "Reel · receita da casa" },
    { id: "seed-2", platform: "linkedin", dia: 3, hora: "07:30", resumo: "Artigo · método" },
  ]);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const p = platformById(platform);
  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (!q) return PAUTAS;
    return PAUTAS.filter(
      (x) =>
        x.titulo.toLowerCase().includes(q) ||
        x.texto.toLowerCase().includes(q) ||
        x.origem.toLowerCase().includes(q),
    );
  }, [busca]);

  const estourou = texto.length > p.limit;
  const pctUso = Math.min(100, (texto.length / p.limit) * 100);

  function trocarPlataforma(id: PlatformId) {
    const eraPreset = PLATFORMS.some((pl) => VARIACOES[pl.id].includes(texto));
    setPlatform(id);
    setVarIdx(0);
    if (eraPreset) setTexto(VARIACOES[id][0]);
  }

  function gerarVariacao() {
    const lista = VARIACOES[platform];
    const next = (varIdx + 1) % lista.length;
    setVarIdx(next);
    setTexto(lista[next]);
    setPauta(null);
  }

  function agendar() {
    if (estourou || !texto.trim()) return;
    const item: Item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      platform,
      dia,
      hora,
      resumo: texto.trim().slice(0, 38),
    };
    setAgenda((a) =>
      [...a, item].sort((x, y) => x.dia - y.dia || x.hora.localeCompare(y.hora)),
    );
    setToast(`${DIAS[dia].k} ${DIAS[dia].d} · ${hora} · ${p.name}`);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3400);
  }

  return (
    <Secao id="agenda" num="02" titulo="Agenda">
      <div className="grid grid-cols-12 gap-x-0 gap-y-6 pb-10">
        <h2 className="exp col-span-12 text-[clamp(1.9rem,4.6vw,3.6rem)] font-black uppercase leading-[0.92] tracking-[-0.035em] md:col-span-7">
          Pesquise, escreva,
          <br />
          agende — aqui mesmo
        </h2>
        <p className="col-span-12 self-end text-[15px] leading-[1.6] text-ink2 md:col-span-4 md:col-start-9">
          Este é o mesmo painel que usamos com os clientes: busque a pauta, escolha a rede, ajuste
          a copy e solte na grade. Experimente — nada é enviado de verdade.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-x-0 border-t border-rule">
        {/* ---------- coluna de edição ---------- */}
        <div className="col-span-12 border-b border-rule py-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:border-rule lg:pr-8">
          {/* 01 buscar */}
          <Bloco num="01" titulo="Buscar pauta">
            <div className="flex items-center gap-3 border border-ink/20 bg-bone px-3.5 py-3 focus-within:border-ink">
              <Search className="h-4 w-4 shrink-0 text-ink2" strokeWidth={1.6} aria-hidden="true" />
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="ex.: tendência, data, formato, concorrente…"
                aria-label="Buscar pauta"
                className="w-full bg-transparent font-mono text-[12px] text-ink outline-none placeholder:text-ink2/60"
              />
              {busca && (
                <button
                  onClick={() => setBusca("")}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal"
                >
                  limpar
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {filtradas.map((x) => {
                const ativa = pauta === x.titulo;
                return (
                  <button
                    key={x.titulo}
                    onClick={() => {
                      setPauta(x.titulo);
                      setTexto(x.texto);
                      setVarIdx(0);
                    }}
                    className={`group flex items-center gap-2 border px-3 py-2 text-left transition-colors ${
                      ativa
                        ? "border-ink bg-ink text-bone"
                        : "border-rule bg-bone hover:border-ink"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] leading-none tnum ${ativa ? "text-signal" : "text-ink2"}`}
                    >
                      {x.volume}
                    </span>
                    <span className="font-mono text-[11px] leading-none">{x.titulo}</span>
                  </button>
                );
              })}
              {filtradas.length === 0 && (
                <p className="border border-dashed border-rule px-4 py-5 font-mono text-[11px] text-ink2">
                  Nenhuma pauta para “{busca}”. Tente “reel”, “trend” ou “dia”.
                </p>
              )}
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink2/80">
              Volume mensal de busca · fonte: radar EngajaSmart
            </p>
          </Bloco>

          {/* 02 criar */}
          <Bloco num="02" titulo="Criar conteúdo">
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((pl) => {
                const ativa = pl.id === platform;
                return (
                  <button
                    key={pl.id}
                    onClick={() => trocarPlataforma(pl.id)}
                    aria-pressed={ativa}
                    className={`flex items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      ativa ? "border-ink bg-ink text-bone" : "border-rule hover:border-ink"
                    }`}
                  >
                    <span
                      className="h-2 w-2 shrink-0"
                      style={{ background: pl.color }}
                      aria-hidden="true"
                    />
                    {pl.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border border-ink/20 bg-bone">
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                rows={5}
                aria-label="Texto da publicação"
                className="w-full resize-none bg-transparent p-4 text-[15px] leading-[1.55] text-ink outline-none placeholder:text-ink2/60"
                placeholder="Escreva a publicação…"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-4 py-2.5">
                <button
                  onClick={gerarVariacao}
                  className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-signal"
                >
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Gerar variação
                </button>
                <span
                  className={`font-mono text-[11px] tnum ${estourou ? "text-signal" : "text-ink2"}`}
                >
                  {texto.length.toLocaleString("pt-BR")} / {p.limit.toLocaleString("pt-BR")}
                  <span className="ml-2 hidden sm:inline">caracteres</span>
                </span>
              </div>
              <div className="h-[3px] w-full bg-panel">
                <div
                  className={`h-full transition-all duration-300 ${estourou ? "bg-signal" : "bg-ink"}`}
                  style={{ width: `${pctUso}%` }}
                />
              </div>
            </div>
            {estourou && (
              <p className="mt-2 font-mono text-[11px] text-signal">
                Copy acima do limite do {p.name}. Corte {texto.length - p.limit} caracteres.
              </p>
            )}
          </Bloco>

          {/* 03 agendar */}
          <Bloco num="03" titulo="Agendar">
            <div className="flex flex-wrap gap-2">
              {DIAS.map((d, i) => (
                <button
                  key={d.k}
                  onClick={() => setDia(i)}
                  aria-pressed={dia === i}
                  className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    dia === i ? "border-ink bg-ink text-bone" : "border-rule hover:border-ink"
                  }`}
                >
                  {d.k} <span className="tnum opacity-70">{d.d}</span>
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {HORAS.map((h) => (
                <button
                  key={h}
                  onClick={() => setHora(h)}
                  aria-pressed={hora === h}
                  className={`border px-3 py-2 font-mono text-[11px] tnum transition-colors ${
                    hora === h ? "border-ink bg-ink text-bone" : "border-rule hover:border-ink"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                onClick={agendar}
                disabled={estourou || !texto.trim()}
                className="group flex items-center gap-2.5 bg-signal px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:bg-rule disabled:text-ink2"
              >
                <CalendarPlus className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Agendar na grade
              </button>
              <p className="font-mono text-[10px] uppercase leading-[1.7] tracking-[0.14em] text-ink2">
                Melhor horário do {p.name}: <span className="text-ink">{p.best}</span>
                <br />
                Aprovação do cliente em 1 clique
              </p>
            </div>
          </Bloco>
        </div>

        {/* ---------- coluna de prévia + grade ---------- */}
        <div className="col-span-12 py-8 lg:col-span-5 lg:pl-8">
          <div className="flex items-center justify-between">
            <Etiqueta className="text-ink2">Prévia · {p.name}</Etiqueta>
            <Etiqueta className="text-ink2">{DIAS[dia].k} {DIAS[dia].d} · {hora}</Etiqueta>
          </div>

          <div className="mt-4">
            <Previa platform={platform} texto={texto} />
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-rule pt-4">
            <Etiqueta className="text-ink">Grade da semana</Etiqueta>
            <Etiqueta className="text-ink2">{agenda.length} peças</Etiqueta>
          </div>

          <div className="mt-3 overflow-x-auto">
            <div className="min-w-[440px]">
              <div className="grid grid-cols-7 border-b border-rule">
                {DIAS.map((d, i) => (
                  <div
                    key={d.k}
                    className={`px-1.5 py-2 text-center font-mono text-[10px] uppercase tracking-[0.08em] ${
                      i === dia ? "bg-ink text-bone" : "text-ink2"
                    }`}
                  >
                    {d.k}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {DIAS.map((d, i) => (
                  <div
                    key={d.k}
                    className={`min-h-[132px] space-y-1.5 border-b border-r border-rule p-1.5 last:border-r-0 ${
                      i === dia ? "bg-panel/60" : ""
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {agenda
                        .filter((it) => it.dia === i)
                        .map((it) => {
                          const pl = platformById(it.platform);
                          return (
                            <motion.button
                              key={it.id}
                              layout={!reduce}
                              initial={reduce ? false : { opacity: 0, scale: 0.86, y: -8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.86 }}
                              transition={{ type: "spring", stiffness: 460, damping: 30 }}
                              onClick={() =>
                                setAgenda((a) => a.filter((x) => x.id !== it.id))
                              }
                              title="Clique para remover"
                              className="block w-full border border-rule bg-bone p-1.5 text-left transition-colors hover:border-signal"
                            >
                              <span className="flex items-center gap-1.5">
                                <span
                                  className="h-1.5 w-1.5 shrink-0"
                                  style={{ background: pl.color }}
                                  aria-hidden="true"
                                />
                                <span className="font-mono text-[9px] tnum leading-none text-ink2">
                                  {it.hora}
                                </span>
                              </span>
                              <span className="mt-1 block truncate font-mono text-[9.5px] leading-tight text-ink">
                                {it.resumo}
                              </span>
                            </motion.button>
                          );
                        })}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {agenda.length === 0 && (
                <p className="mt-3 border border-dashed border-rule px-4 py-5 text-center font-mono text-[11px] text-ink2">
                  Grade vazia. Comece pela etapa 01.
                </p>
              )}
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink2/80">
                Clique em uma peça para removê-la
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-ink px-4 py-3 text-bone shadow-[6px_6px_0_0_rgba(229,67,43,1)]"
            role="status"
          >
            <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Agendado · {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </Secao>
  );
}

function Bloco({
  num,
  titulo,
  children,
}: {
  num: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-8 last:mb-0">
      <div className="mb-3.5 flex items-baseline gap-3">
        <Etiqueta className="text-signal">{num}</Etiqueta>
        <Etiqueta className="text-ink">{titulo}</Etiqueta>
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

function Previa({ platform, texto }: { platform: PlatformId; texto: string }) {
  const p = platformById(platform);
  const midia = "images/case-cafe.jpg";

  if (platform === "tiktok") {
    return (
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[248px] overflow-hidden bg-ink">
        <img
          src={midia}
          alt="Prévia do vídeo para o TikTok"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="bg-signal px-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-bone">
            Em breve
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-12">
          <p className="font-mono text-[11px] font-medium text-white">{CONTA.handle}</p>
          <p className="mt-1.5 line-clamp-4 text-[12px] leading-[1.45] text-white/95">{texto}</p>
        </div>
        <div className="absolute bottom-4 right-3 flex flex-col items-center gap-3.5 text-white">
          <Heart className="h-5 w-5" strokeWidth={1.6} />
          <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
          <Bookmark className="h-5 w-5" strokeWidth={1.6} />
        </div>
      </div>
    );
  }

  const footer =
    platform === "linkedin" ? (
      <div className="flex items-center gap-6 border-t border-rule px-4 py-2.5 text-ink2">
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
          <ThumbsUp className="h-4 w-4" strokeWidth={1.5} /> Curtir
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> Comentar
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
          <Share2 className="h-4 w-4" strokeWidth={1.5} /> Compartilhar
        </span>
      </div>
    ) : platform === "x" ? (
      <div className="flex items-center justify-between border-t border-rule px-4 py-2.5 text-ink2">
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
        <Repeat2 className="h-4 w-4" strokeWidth={1.5} />
        <Heart className="h-4 w-4" strokeWidth={1.5} />
        <Share2 className="h-4 w-4" strokeWidth={1.5} />
      </div>
    ) : platform === "facebook" ? (
      <div className="flex items-center gap-5 border-t border-rule px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink2">
        <span className="flex items-center gap-1.5">
          <ThumbsUp className="h-4 w-4" strokeWidth={1.5} /> Curtir
        </span>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> Comentar
        </span>
        <span className="flex items-center gap-1.5">
          <Share2 className="h-4 w-4" strokeWidth={1.5} /> Compartilhar
        </span>
      </div>
    ) : (
      <div className="flex items-center gap-5 border-t border-rule px-4 py-2.5 text-ink2">
        <Heart className="h-4 w-4" strokeWidth={1.5} />
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
        <Send className="h-4 w-4" strokeWidth={1.5} />
        <Bookmark className="ml-auto h-4 w-4" strokeWidth={1.5} />
      </div>
    );

  return (
    <div className="border border-rule bg-[#ffffff]">
      <div className="flex items-center gap-3 px-4 pt-3.5 pb-2.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium text-bone"
          style={{ background: p.color === "#000000" ? "#14161b" : p.color }}
          aria-hidden="true"
        >
          SA
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[13.5px] font-semibold leading-tight">
              {CONTA.nome}
            </span>
            {platform !== "facebook" && (
              <span className="text-[11px] text-ink2" aria-hidden="true">
                ✓
              </span>
            )}
          </span>
          <span className="block truncate font-mono text-[10.5px] leading-tight text-ink2">
            {CONTA.handle} · agora
          </span>
        </span>
        <MoreHorizontal className="h-4 w-4 shrink-0 text-ink2" strokeWidth={1.5} />
      </div>

      <p className="px-4 pb-3 text-[14.5px] leading-[1.5] text-ink">{texto}</p>

      <img
        src={midia}
        alt="Prévia da imagem da publicação"
        className="aspect-[4/3] w-full object-cover"
      />

      {platform === "instagram" && (
        <div className="flex items-center justify-between px-4 py-2.5 text-ink2">
          <span className="flex items-center gap-4">
            <Heart className="h-5 w-5" strokeWidth={1.5} />
            <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
            <Send className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <Bookmark className="h-5 w-5" strokeWidth={1.5} />
        </div>
      )}
      {footer}
      {platform === "instagram" && (
        <div className="px-4 pb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ink2">
          1.284 curtidas · 96 comentários
        </div>
      )}
      {platform === "x" && (
        <div className="px-4 pb-3 font-mono text-[10px] tnum text-ink2">
          14 respostas · 61 reposts · 402 curtidas
        </div>
      )}
    </div>
  );
}
