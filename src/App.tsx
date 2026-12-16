import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Servicos from "./components/Servicos";
import Compositor from "./components/Compositor";
import Portfolio from "./components/Portfolio";
import Prova from "./components/Prova";
import Contato from "./components/Contato";
import { Etiqueta } from "./components/ui";
import { CONTATO } from "./data";

const WA = `https://wa.me/${CONTATO.whatsappRaw}?text=${encodeURIComponent(
  "Olá, quero uma consultoria de redes sociais com a EngajaSmart",
)}`;

const COLUNAS = [
  {
    titulo: "Serviços",
    itens: [
      ["Procurar pauta", "#servicos"],
      ["Criar conteúdo", "#servicos"],
      ["Agendar publicação", "#agenda"],
      ["Relatório mensal", "#portfolio"],
    ],
  },
  {
    titulo: "Estúdio",
    itens: [
      ["Portfólio", "#portfolio"],
      ["Resultados", "#topo"],
      ["Contato", "#contato"],
      ["Consultoria grátis", "#contato"],
    ],
  },
  {
    titulo: "Redes",
    itens: [
      ["Instagram", "https://www.instagram.com/engajasmart/"],
      ["Facebook", "https://www.facebook.com/EngajaSmart/"],
      [
        "LinkedIn",
        "https://www.linkedin.com/company/145571365/admin/page-posts/published/",
      ],
      ["TikTok", "https://www.tiktok.com/@engaja_smart"],
    ],
  },
];

export default function App() {
  return (
    <div className="relative min-h-screen bg-bone">
      <div
        className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.05] mix-blend-multiply"
        aria-hidden="true"
      />

      <Nav />

      <main className="pt-[58px]">
        <Hero />
        <Servicos />
        <Compositor />
        <Portfolio />
        <Prova />
        <Contato />

        {/* faixa final de CTA */}
        <section className="border-t border-rule bg-panel/60">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8 md:py-16">
            <p className="exp max-w-[18ch] text-[clamp(1.6rem,3.6vw,2.9rem)] font-black uppercase leading-[0.95] tracking-[-0.035em]">
              Sua grade começa na segunda
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={WA}
                target="_blank"
                rel="noreferrer"
                className="bg-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-signal"
              >
                Falar no WhatsApp
              </a>
              <a
                href={`mailto:${CONTATO.email}`}
                className="border border-ink/25 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone"
              >
                {CONTATO.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-ink text-bone">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
          <div className="grid grid-cols-12 gap-x-0 gap-y-10">
            <div className="col-span-12 md:col-span-4">
              <span className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center bg-signal font-mono text-[11px] font-medium text-bone">
                  E
                </span>
                <span className="exp text-[16px] font-extrabold uppercase leading-none tracking-[-0.02em]">
                  Engaja<span className="text-signal">Smart</span>
                </span>
              </span>
              <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.55] text-bone/70">
                Estúdio de gestão de redes sociais. Pesquisar, criar e agendar conteúdo nas
                principais redes — para marcas que precisam aparecer todo dia.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Facebook", "Instagram", "TikTok", "LinkedIn"].map((r) => (
                  <span
                    key={r}
                    className="border border-bone/25 px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone/70"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {COLUNAS.map((c) => (
              <nav key={c.titulo} className="col-span-6 md:col-span-2" aria-label={c.titulo}>
                <Etiqueta className="text-signal">{c.titulo}</Etiqueta>
                <ul className="mt-4 space-y-2.5">
                  {c.itens.map(([rotulo, href]) => (
                    <li key={rotulo}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 text-[14px] text-bone/70 transition-colors hover:text-bone"
                      >
                        {rotulo}
                        {href.startsWith("http") && (
                          <span className="text-signal" aria-hidden="true">
                            ↗
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-12 md:col-span-2">
              <Etiqueta className="text-signal">Fale conosco</Etiqueta>
              <ul className="mt-4 space-y-2.5 font-mono text-[11.5px] leading-[1.6]">
                <li>
                  <a
                    href={`mailto:${CONTATO.email}`}
                    className="break-all text-bone/70 transition-colors hover:text-bone"
                  >
                    {CONTATO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={WA}
                    target="_blank"
                    rel="noreferrer"
                    className="tnum text-bone/70 transition-colors hover:text-bone"
                  >
                    <span className="text-bone/50">(Whatsapp)</span> {CONTATO.whatsapp}
                  </a>
                </li>
                <li className="text-bone/50">Atendimento remoto</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-bone/20 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 EngajaSmart · CNPJ 42.118.907/0001-33</span>
            <span>Política de privacidade · Termos de uso</span>
            <span className="flex items-center gap-2">
              <span className="blip h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              Grade no ar 24/7
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
