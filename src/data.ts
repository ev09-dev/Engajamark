export type PlatformId = "facebook" | "instagram" | "tiktok" | "linkedin" | "x";

export type Platform = {
  id: PlatformId;
  name: string;
  short: string;
  color: string;
  limit: number;
  best: string;
};

export const PLATFORMS: Platform[] = [
  { id: "instagram", name: "Instagram", short: "IG", color: "#E1306C", limit: 2200, best: "12:00 e 21:00" },
  { id: "tiktok", name: "TikTok", short: "TT", color: "#0F0F0F", limit: 2200, best: "11:30 e 19:00" },
  { id: "facebook", name: "Facebook", short: "FB", color: "#1877F2", limit: 63206, best: "09:00 e 19:30" },
  { id: "linkedin", name: "LinkedIn", short: "IN", color: "#0A66C2", limit: 3000, best: "08:15 e 17:00" },
  { id: "x", name: "X", short: "X", color: "#000000", limit: 280, best: "07:30 e 20:00" },
];

export const platformById = (id: PlatformId) => PLATFORMS.find((p) => p.id === id) ?? PLATFORMS[0];

/* ---------------- Portfólio ---------------- */

export type Caso = {
  slug: string;
  cliente: string;
  setor: string;
  cidade: string;
  imagem: string;
  desafio: string;
  resposta: string;
  redes: PlatformId[];
  metricas: { valor: string; rotulo: string }[];
  periodo: string;
};

export const CASOS: Caso[] = [
  {
    slug: "serra-alta",
    cliente: "Café Serra Alta",
    setor: "Cafeteria de especialidade",
    cidade: "Belo Horizonte, MG",
    imagem: "images/case-cafe.jpg",
    desafio: "Seis lojas, nenhuma rotina de publicação e um feed que mudava de visual a cada mês.",
    resposta:
      "Calendário editorial fixo, dois Reels de receita por semana e um roteiro de bastidores gravado nas próprias lojas.",
    redes: ["instagram", "tiktok", "facebook"],
    metricas: [
      { valor: "+312%", rotulo: "alcance orgânico em 90 dias" },
      { valor: "18,4 mil", rotulo: "novos seguidores" },
      { valor: "41 mil", rotulo: "views em Reels por mês" },
    ],
    periodo: "contrato desde março de 2024",
  },
  {
    slug: "orbita",
    cliente: "Órbita Fintech",
    setor: "Serviços financeiros",
    cidade: "Atendimento remoto",
    imagem: "images/case-fintech.jpg",
    desafio: "Marca técnica com produto bom e nenhuma voz no LinkedIn nem no X.",
    resposta:
      "Linha editorial de conteúdo educativo, threads semanais sobre regulação e rotina de respostas em tempo real.",
    redes: ["linkedin", "x"],
    metricas: [
      { valor: "2,1 mi", rotulo: "impressões por mês" },
      { valor: "47", rotulo: "leads qualificados por mês" },
      { valor: "3,4%", rotulo: "taxa média de engajamento" },
    ],
    periodo: "contrato desde janeiro de 2025",
  },
  {
    slug: "vitalis",
    cliente: "Clínica Vitalis",
    setor: "Saúde e bem-estar",
    cidade: "Curitiba, PR",
    imagem: "images/case-clinica.jpg",
    desafio: "Agenda dependente de indicação boca a boca e conteúdo clínico ilegível para o público.",
    resposta:
      "Série de carrosséis com linguagem simples, histórias de pacientes e gestão de mensagens em até 10 minutos.",
    redes: ["instagram", "facebook"],
    metricas: [
      { valor: "63", rotulo: "agendamentos diretos por mês" },
      { valor: "+127%", rotulo: "visitas ao perfil" },
      { valor: "2.400", rotulo: "mensagens respondidas" },
    ],
    periodo: "contrato desde junho de 2024",
  },
  {
    slug: "nomade",
    cliente: "Nômade Atelier",
    setor: "Moda autoral",
    cidade: "Recife, PE",
    imagem: "images/case-atelier.jpg",
    desafio: "Estúdio de cinco pessoas competindo com grandes marcas no mesmo feed.",
    resposta:
      "Vídeos de processo, trend de áudio adaptado ao produto e uma linha de bastidores que virou assinatura da marca.",
    redes: ["tiktok", "instagram", "x"],
    metricas: [
      { valor: "2,4 mi", rotulo: "views em um único vídeo" },
      { valor: "9,1 mil", rotulo: "seguidores em 60 dias" },
      { valor: "18%", rotulo: "taxa de salvamento" },
    ],
    periodo: "contrato desde setembro de 2025",
  },
];

/* ---------------- Pautas (etapa 01) ---------------- */

export type Pauta = { titulo: string; volume: string; origem: string; texto: string };

export const PAUTAS: Pauta[] = [
  {
    titulo: "Dia do Café — 12/09",
    volume: "18.400",
    origem: "calendário editorial",
    texto:
      "No Dia do Café a gente abre as portas às 7h. Qual é o seu pedido de sempre? Comenta aqui que a primeira dose da semana é por nossa conta.",
  },
  {
    titulo: "Trend de áudio em alta",
    volume: "128.000",
    origem: "som em ascensão · TikTok",
    texto:
      "O áudio que todo mundo está usando chegou aqui primeiro. Gravamos em três takes, erramos dois e deixamos o terceiro no corte final.",
  },
  {
    titulo: "Bastidores de produção",
    volume: "31.900",
    origem: "escuta ativa · concorrentes",
    texto:
      "Ninguém mostra a parte chata: a fila de produção às 5h da manhã. É ela que garante o que chega pronto na sua mesa.",
  },
  {
    titulo: "Depoimento em carrossel",
    volume: "12.700",
    origem: "formato com maior salvamento",
    texto:
      "Cinco anos usando o produto e ainda continuo surpreso. A história completa, em cinco telas, está no carrossel.",
  },
  {
    titulo: "Comparativo antes e depois",
    volume: "26.500",
    origem: "formato com maior compartilhamento",
    texto:
      "Antes e depois não é filtro, é processo. Passo a passo do que mudou entre o primeiro e o último lote.",
  },
  {
    titulo: "Pergunta e resposta nos stories",
    volume: "9.300",
    origem: "engajamento direto",
    texto: "Manda a pergunta que a gente responde ao vivo no stories, sem roteiro e sem filtro.",
  },
  {
    titulo: "Black Friday antecipada",
    volume: "210.000",
    origem: "sazonalidade · outubro",
    texto:
      "A Black Friday começa antes da data. Quem entra na lista agora garante o preço de antes da queda.",
  },
];

/* ---------------- Copies (etapa 02) ---------------- */

export const VARIACOES: Record<PlatformId, string[]> = {
  instagram: [
    "No Dia do Café a gente abre as portas às 7h. Qual é o seu pedido de sempre? Comenta aqui que a primeira dose da semana é por nossa conta.",
    "Café coado na hora, pão na chapa e nenhum atalho. Se você também começa o dia nesse ritmo, salva esse post para lembrar amanhã cedo.",
    "Três anos afinando a receita do nosso blend. O resultado está na xícara — e na fila que forma antes das 8h.",
  ],
  tiktok: [
    "A gente abriu às 7h e às 7h04 já tinha fila. O áudio que todo mundo está usando chegou aqui primeiro.",
    "Ninguém te mostra o café sendo feito às 5h da manhã. Então a gente mostra.",
    "POV: você chega no trabalho antes do barista e ainda pega o primeiro espresso da casa.",
  ],
  facebook: [
    "No Dia do Café a gente abre às 7h em todas as lojas. Traga este post no balcão e ganhe um café duplo até o fim da semana.",
    "Nosso blend foi reformulado depois de 40 testes. Conteúdo novo toda terça, bastidores toda quinta. Curte a página para acompanhar.",
    "Pergunta sincera: coado ou espresso? A resposta divide a equipe desde 2019 e queremos saber o seu lado.",
  ],
  linkedin: [
    "Reposicionamos a marca a partir de uma pergunta simples: o que nosso cliente perde ao escolher outro fornecedor? Em 90 dias, o alcance orgânico cresceu 312%. O detalhe do método está no artigo.",
    "Bastidor de operação: como estruturamos um calendário editorial de 12 meses para uma rede com seis lojas e nenhuma rotina de publicação.",
    "Conteúdo B2B não é sobre volume, é sobre consequência. Cada peça precisa responder a uma pergunta que o comprador já está fazendo.",
  ],
  x: [
    "Café às 7h, fila às 7h04. Bastidor de operação em um minuto. 🧵",
    "Testamos 40 receitas antes de fechar o blend. O post abaixo explica por que isso importa para o seu negócio.",
    "Se o seu feed só publica quando sobra tempo, você não tem estratégia — você tem improviso.",
  ],
};

/* ---------------- Grade ao vivo (hero) ---------------- */

export type Bloco = { h: number; label: string; lane: PlatformId };

export const LANE_START = 6;
export const LANE_END = 22;

export const BLOCOS: Bloco[] = [
  { h: 7, label: "Thread · regulação", lane: "x" },
  { h: 10.5, label: "Notícia · setor", lane: "x" },
  { h: 15, label: "Resposta · comunidade", lane: "x" },
  { h: 20, label: "Resumo do dia", lane: "x" },

  { h: 8, label: "Artigo · método", lane: "linkedin" },
  { h: 14, label: "Post · case", lane: "linkedin" },
  { h: 16.5, label: "Vaga · carreira", lane: "linkedin" },

  { h: 7.5, label: "Stories · bastidores", lane: "instagram" },
  { h: 12, label: "Reel · receita", lane: "instagram" },
  { h: 17, label: "Carrossel · antes/depois", lane: "instagram" },
  { h: 21, label: "Stories · enquete", lane: "instagram" },

  { h: 11.5, label: "Vídeo · trend", lane: "tiktok" },
  { h: 18.5, label: "Vídeo · tutorial", lane: "tiktok" },
  { h: 21.5, label: "Dueto · parceiro", lane: "tiktok" },

  { h: 9, label: "Link · blog", lane: "facebook" },
  { h: 13, label: "Foto · produto", lane: "facebook" },
  { h: 19.5, label: "Ao vivo · perguntas", lane: "facebook" },
];

/* ---------------- Contato ---------------- */

export const CONTATO = {
  email: "contact@engajasmart.com",
  whatsapp: "+244 952 981125",
  whatsappRaw: "244952981125",
};
