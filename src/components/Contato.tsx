import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { CONTATO, PLATFORMS, type PlatformId } from "../data";
import { Etiqueta, Secao } from "./ui";

const WA = `https://wa.me/${CONTATO.whatsappRaw}?text=${encodeURIComponent(
  "Olá, quero uma consultoria de redes sociais com a EngajaSmart",
)}`;

export default function Contato() {
  const reduce = useReducedMotion();
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [redes, setRedes] = useState<PlatformId[]>(["instagram", "linkedin"]);
  const [msg, setMsg] = useState("");

  const toggleRede = (id: PlatformId) =>
    setRedes((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  function enviar(e: FormEvent) {
    e.preventDefault();
    const corpo = [
      `Nome: ${nome || "—"}`,
      `Empresa: ${empresa || "—"}`,
      `Redes de interesse: ${redes.length ? redes.join(", ") : "—"}`,
      "",
      msg || "Gostaria de uma consultoria.",
    ].join("\n");
    window.location.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent(
      `Consultoria — ${empresa || nome || "novo contato"}`,
    )}&body=${encodeURIComponent(corpo)}`;
  }

  return (
    <Secao id="contato" num="04" titulo="Contato">
      <div className="grid grid-cols-12 gap-x-0 gap-y-7 pb-10">
        <h2 className="exp col-span-12 text-[clamp(2rem,5.4vw,4.4rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] md:col-span-8">
          Vamos colocar
          <br />
          sua marca{" "}
          <em className="font-serif text-[1.05em] font-normal normal-case italic tracking-[-0.01em] text-signal">
            no ar
          </em>
        </h2>
        <p className="col-span-12 self-end text-[15px] leading-[1.6] text-ink2 md:col-span-4 md:col-start-9">
          Trinta minutos de conversa, sem compromisso. A gente audita o seu perfil, mostra a grade
          que montaria para as próximas 12 semanas e você decide depois.
        </p>
      </div>

      {/* canais de roteamento */}
      <div className="grid grid-cols-12 border-t border-rule">
        <a
          href={`mailto:${CONTATO.email}?subject=${encodeURIComponent("Consultoria EngajaSmart")}`}
          className="group col-span-12 border-b border-rule py-7 transition-colors duration-300 hover:bg-panel md:col-span-6 md:border-b-0 md:border-r md:pr-8"
        >
          <span className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-signal" strokeWidth={1.6} aria-hidden="true" />
            <Etiqueta className="text-ink2">Canal 01 · E-mail</Etiqueta>
          </span>
          <span className="exp mt-4 block break-words text-[clamp(1.15rem,2.5vw,1.9rem)] font-extrabold lowercase leading-[1.1] tracking-[-0.02em] group-hover:text-signal">
            {CONTATO.email}
          </span>
          <span className="mt-3 block font-mono text-[10.5px] uppercase leading-[1.7] tracking-[0.14em] text-ink2">
            Briefing, proposta e contratos
            <br />
            Resposta em até 1 dia útil
          </span>
          <ArrowUpRight
            className="mt-4 h-5 w-5 text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </a>

        <a
          href={WA}
          target="_blank"
          rel="noreferrer"
          className="group col-span-12 border-b border-rule py-7 transition-colors duration-300 hover:bg-panel md:col-span-6 md:border-b-0 md:pl-8"
        >
          <span className="flex items-center gap-3">
            <MessageCircle className="h-4 w-4 text-signal" strokeWidth={1.6} aria-hidden="true" />
            <Etiqueta className="text-ink2">Canal 02 · WhatsApp</Etiqueta>
          </span>
          <span className="exp mt-4 block text-[clamp(1.15rem,2.5vw,1.9rem)] font-extrabold leading-[1.1] tracking-[-0.02em] tnum group-hover:text-signal">
            {CONTATO.whatsapp}
          </span>
          <span className="mt-3 block font-mono text-[10.5px] uppercase leading-[1.7] tracking-[0.14em] text-ink2">
            Seg a Sex · 09:00 às 18:00
            <br />
            Resposta média em 10 minutos
          </span>
          <ArrowUpRight
            className="mt-4 h-5 w-5 text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </a>
      </div>

      {/* formulário */}
      <div className="grid grid-cols-12 gap-x-0 gap-y-8 border-t border-rule pt-10">
        <div className="col-span-12 md:col-span-4">
          <Etiqueta className="text-signal">O que acontece depois</Etiqueta>
          <ol className="mt-5 space-y-4">
            {[
              ["10 min", "Primeira resposta no WhatsApp ou e-mail"],
              ["48 h", "Diagnóstico das suas cinco contas"],
              ["5 dias", "Plano editorial de 12 semanas na sua mesa"],
            ].map(([n, t]) => (
              <li key={n} className="flex items-baseline gap-4 border-b border-rule pb-4">
                <span className="exp w-[64px] shrink-0 text-[15px] font-extrabold tnum">{n}</span>
                <span className="text-[14px] leading-[1.5] text-ink2">{t}</span>
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={enviar} className="col-span-12 md:col-span-7 md:col-start-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Campo label="Nome" value={nome} onChange={setNome} placeholder="Como te chamamos?" />
            <Campo
              label="Empresa"
              value={empresa}
              onChange={setEmpresa}
              placeholder="Marca ou CNPJ"
            />
          </div>

          <fieldset className="mt-6">
            <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink2">
              Quer gerenciar quais redes?
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {PLATFORMS.map((p) => {
                const on = redes.includes(p.id);
                return (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => toggleRede(p.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      on ? "border-ink bg-ink text-bone" : "border-rule text-ink2 hover:border-ink"
                    }`}
                  >
                    <span
                      className="h-2 w-2 shrink-0"
                      style={{ background: p.color }}
                      aria-hidden="true"
                    />
                    {p.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6">
            <label
              htmlFor="msg"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink2"
            >
              Sobre o projeto
            </label>
            <textarea
              id="msg"
              rows={4}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Hoje publicamos…, nosso maior desafio é…"
              className="mt-3 w-full resize-none border border-ink/20 bg-bone px-4 py-3 text-[15px] leading-[1.55] text-ink outline-none transition-colors placeholder:text-ink2/60 focus:border-ink"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <motion.button
              whileTap={reduce ? undefined : { scale: 0.97 }}
              type="submit"
              className="bg-ink px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-signal"
            >
              Solicitar consultoria
            </motion.button>
            <p className="max-w-[34ch] font-mono text-[10px] uppercase leading-[1.7] tracking-[0.12em] text-ink2">
              Abre seu e-mail já preenchido. Ou fale direto no WhatsApp — é mais rápido.
            </p>
          </div>
        </form>
      </div>
    </Secao>
  );
}

function Campo({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const id = `campo-${label.toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink2">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-3 w-full border-b border-ink/25 bg-transparent pb-2.5 text-[16px] text-ink outline-none transition-colors placeholder:text-ink2/55 focus:border-signal"
      />
    </div>
  );
}
