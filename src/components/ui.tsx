import type { ReactNode } from "react";

/* Marca EngajaSmart — glifo de transmissão (ponto emissor + duas ondas) */
export function Marca({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="0" y="0" width="32" height="32" fill="#14161b" />
      <circle cx="9.5" cy="22.5" r="3.4" fill="#e5432b" />
      <path
        d="M9.5 15.6a6.9 6.9 0 0 1 6.9 6.9"
        fill="none"
        stroke="#f2efe8"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M9.5 8.8a13.7 13.7 0 0 1 13.7 13.7"
        fill="none"
        stroke="#f2efe8"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path d="M25.4 6.2h3.4v3.4" fill="none" stroke="#e5432b" strokeWidth="2.4" />
    </svg>
  );
}

export function Logotipo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Marca className="h-6 w-6 shrink-0" />
      <span className="exp text-[15px] font-extrabold uppercase leading-none tracking-[-0.02em] text-ink">
        Engaja<span className="text-signal">Smart</span>
      </span>
    </span>
  );
}

export function Etiqueta({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block font-mono text-[10px] uppercase leading-none tracking-[0.22em] ${className}`}
    >
      {children}
    </span>
  );
}

/* Seção com trilho numerado à esquerda (régua vertical) e medida editorial à direita */
export function Secao({
  id,
  num,
  titulo,
  children,
  className = "",
}: {
  id: string;
  num: string;
  titulo: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-rule ${className}`}>
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-0 px-5 md:px-8">
        <aside className="col-span-12 flex items-center gap-4 border-b border-rule py-3.5 md:col-span-2 md:sticky md:top-[70px] md:block md:self-start md:border-b-0 md:py-10">
          <Etiqueta className="text-signal">{num}</Etiqueta>
          <Etiqueta className="text-ink2 md:mt-7 md:block md:[writing-mode:vertical-rl]">
            {titulo}
          </Etiqueta>
        </aside>
        <div className="col-span-12 py-10 md:col-span-10 md:border-l md:border-rule md:py-16 md:pl-8">
          {children}
        </div>
      </div>
    </section>
  );
}

export function Botao({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200";
  const styles =
    variant === "solid"
      ? "bg-ink text-bone hover:bg-signal"
      : "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone";
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}
