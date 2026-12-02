export type Chat = {
  name: string;
  initial: string;
  time: string;
  chip: string;
  url: string;
  cta: string;
  msgs: { t: string; out?: boolean }[];
};

/** Conversas que se alternam no celular do topo da página. */
export const chats: Chat[] = [
  {
    name: "Clínica Estética",
    initial: "C",
    time: "Hoje · 23:14",
    chip: "Nova cliente agendada",
    url: "clinicaestetica.com.br",
    cta: "Agendar horário",
    msgs: [
      { t: "Oi! Tem horário para limpeza de pele esta semana?" },
      { t: "Temos sim! Quinta às 10h ou sexta às 15h, qual fica melhor?", out: true },
      { t: "Quinta, por favor." },
      { t: "Agendado! Enviamos um lembrete na véspera.", out: true },
    ],
  },
  {
    name: "Loja de Roupas",
    initial: "L",
    time: "Hoje · 06:52",
    chip: "Pedido reservado",
    url: "lojaderoupas.com.br",
    cta: "Comprar agora",
    msgs: [
      { t: "Esse vestido ainda tem no tamanho M?" },
      { t: "Tem sim! Posso enviar o link para garantir o seu?", out: true },
      { t: "Pode mandar!" },
      { t: "Link enviado! Separamos assim que o pagamento cair.", out: true },
    ],
  },
  {
    name: "Curso Online",
    initial: "E",
    time: "Hoje · 02:31",
    chip: "Aluno recebeu o acesso",
    url: "cursoonline.com.br",
    cta: "Quero me inscrever",
    msgs: [
      { t: "Acabei de comprar o curso, como acesso?" },
      { t: "Bem-vinda! Seu acesso já está no seu e-mail.", out: true },
      { t: "Achei aqui, obrigada!" },
      { t: "Também adicionamos você no grupo da turma.", out: true },
    ],
  },
];

export const problems = [
  {
    title: "Pergunta o preço no direct e some",
    text: "Quando a resposta chega horas depois, o cliente já fechou com quem respondeu primeiro.",
  },
  {
    title: "Tudo depende de você estar online",
    text: "Agendar, mandar link, confirmar pagamento: tarefa repetida que rouba o tempo de atender de verdade.",
  },
  {
    title: "Só existe no Instagram",
    text: "Sem um site claro, quem pesquisa no Google não encontra você, e quem encontra não entende o que você faz.",
  },
];

export type ServiceIcon = "building" | "target" | "cart" | "flow";

export const services: { icon: ServiceIcon; title: string; text: string; ideal: string }[] = [
  {
    icon: "building",
    title: "Sites institucionais",
    text: "Um site completo que apresenta sua empresa, seus serviços e sua equipe, pronto para aparecer no Google.",
    ideal: "clínicas, escritórios, prestadores de serviço",
  },
  {
    icon: "target",
    title: "Landing pages",
    text: "Uma página com um único objetivo: transformar visita em contato, inscrição ou venda.",
    ideal: "lançamentos, eventos, campanhas de anúncio",
  },
  {
    icon: "cart",
    title: "E-commerce",
    text: "Loja virtual com catálogo, carrinho, pagamento online e frete, vendendo mesmo com a loja física fechada.",
    ideal: "lojas de roupa, cosméticos, produtos locais",
  },
];

export const automation = {
  title: "Automações sob medida",
  text: "Suas ferramentas conversando entre si. Um evento acontece e o resto se resolve sozinho: mensagem, e-mail, planilha e acesso, sem tarefa repetida.",
  ideal: "infoprodutores, clínicas, lojas e prestadores de serviço",
  triggers: ["Nova venda", "Formulário enviado", "Novo agendamento"],
  actions: ["Mensagem no WhatsApp", "E-mail de boas-vindas", "Linha na planilha", "Acesso liberado"],
};

export type Project = {
  kind: string;
  year: string;
  title: string;
  text: string;
  /** Imagem dentro de /public. Sem imagem, a página mostra uma capa desenhada. */
  image?: string;
  /** Link do projeto no ar. */
  href?: string;
};

export const projects: Project[] = [
  {
    kind: "Web app · Next.js + Supabase",
    year: "2026",
    title: "Palpite Nosso",
    text: "Bolão da Copa 2026 com ranking, palpites e grupos entre amigos.",
  },
];

export const steps = [
  { title: "Diagnóstico", text: "Entendo como você vende hoje e onde está perdendo tempo ou cliente." },
  { title: "Proposta", text: "Escopo e prazo combinados por escrito, sem surpresa no meio do caminho." },
  { title: "Construção", text: "Você acompanha o andamento e aprova cada parte antes de ir ao ar." },
  { title: "Entrega e suporte", text: "Publicado, testado e com orientação de uso. Ajustes no período combinado." },
];

/** Depoimentos reais. Com a lista vazia, a seção fica escondida. */
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const needs = [
  "Site institucional",
  "Landing page",
  "Loja virtual (e-commerce)",
  "Automação de processos",
  "Ainda não sei, quero orientação",
];

export const deadlines = ["O quanto antes", "Ainda este mês", "Nos próximos 3 meses", "Só estou pesquisando"];

export const marquee = [
  "Resposta em segundos",
  "Site rápido",
  "Aparecer no Google",
  "Loja aberta 24h",
  "Menos trabalho manual",
  "Mais conversas viram venda",
];
