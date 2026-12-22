import type { LandingPageContent } from "@/types/landing-page";

export const landingPageContent: LandingPageContent = {
  announcement: {
    badge: "AULÃO AO VIVO · DEMO",
    text: "Encontro prático gratuito em ambiente demonstrativo — sem gravação comercial.",
    linkLabel: "Ver cronograma",
    linkHref: "#inscricao-final",
  },
  navigation: [
    { label: "O Problema", href: "#problema" },
    { label: "Metodologia", href: "#etapas" },
    { label: "Especialista", href: "#especialista" },
    { label: "Resultados Demo", href: "#depoimentos" },
    { label: "Dúvidas", href: "#faq" },
  ],
  hero: {
    eyebrow: "ROTA ENCAIXE · EDIÇÃO DEMONSTRATIVA",
    title: "Estruture seu primeiro produto digital de entrada",
    highlight: "com método enxuto e página de alta conversão.",
    subtitle:
      "Em 60 minutos objetivos, você aprende a transformar um conhecimento específico em uma oferta clara, acessível e pronta para validar demanda — sem precisar de equipe grande ou funis labirínticos.",
    meta: [
      "Formato prático e direto",
      "Mapa de oferta incluso",
      "Inscrição demonstrativa local",
    ],
    formTitle: "Reserve seu lugar (demo)",
    formDescription:
      "Simulação local: nenhum dado é enviado para servidores externos.",
  },
  marqueePrimary: [
    "OFERTA DE ENTRADA",
    "VALIDAÇÃO EM 48H",
    "FUNIL ENXUTO",
    "COPY OBJETIVA",
    "ZERO ACHISMO",
    "CONVERSÃO CLARA",
  ],
  problem: {
    eyebrow: "Diagnóstico direto",
    title: "Por que tanta gente trava antes de publicar a primeira oferta?",
    description:
      "O problema raramente é falta de conhecimento. Na maioria dos casos, a energia se perde em decisões desnecessárias antes mesmo de testar se o mercado quer comprar.",
    items: [
      {
        code: "01",
        title: "Escopo gigante demais",
        description:
          "Semanas gravando dezenas de aulas ou construindo sistemas complexos para uma promessa que ainda não foi validada com clientes reais.",
      },
      {
        code: "02",
        title: "Mensagem genérica",
        description:
          "Quando a página tenta falar com todo mundo ao mesmo tempo, o leitor não entende em 5 segundos o que está sendo resolvido.",
      },
      {
        code: "03",
        title: "Ferramentas em excesso",
        description:
          "Assinar cinco plataformas diferentes e automatizar fluxos antes de ter uma única oferta simples rodando só aumenta o atrito.",
      },
      {
        code: "04",
        title: "Falta de sequência lógica",
        description:
          "Sem uma estrutura clara de problema, mecanismo, prova e próximo passo, até visitantes interessados saem sem agir.",
      },
    ],
    callout: {
      title: "A virada está na simplicidade bem executada.",
      text: "Você não precisa de um lançamento cinematográfico. Precisa de um problema específico, uma solução aplicável rápido e uma página que conduza a decisão sem ruído.",
    },
  },
  steps: {
    eyebrow: "Metodologia em 4 etapas",
    title: "O mapa completo que você vai ver no aulão",
    description:
      "Cada bloco foi desenhado para sair da teoria e virar estrutura executável ainda na mesma semana.",
    items: [
      {
        title: "Recorte de dor e promessa mensurável",
        description:
          "Como escolher um problema urgente e específico para caber em um produto de entrada de consumo rápido, sem promessas exageradas.",
      },
      {
        title: "Arquitetura da oferta enxuta",
        description:
          "Definição de entregável principal, checklist complementar, critério de sucesso e precificação coerente com o valor entregue.",
      },
      {
        title: "Página direta e escaneável",
        description:
          "Ordem exata de seções, hierarquia tipográfica, pontos de prova e CTA sem distrações para desktop e celular.",
      },
      {
        title: "Ritual de validação e próximos passos",
        description:
          "Como medir interesse real, ajustar a copy com base em objeções reais e evoluir a oferta só depois da primeira tração.",
      },
    ],
  },
  marqueeSecondary: [
    "SEM BACKEND DESNECESSÁRIO",
    "ARQUITETURA MODULAR",
    "DESIGN INTENCIONAL",
    "MOBILE FIRST",
    "FOCO EM LEITURA",
    "DECISÃO SEM ATRITO",
  ],
  specialist: {
    eyebrow: "Quem conduz o encontro",
    name: "Rafael Mendes",
    role: "Estrategista de Produto Digital · Perfil Demonstrativo",
    bio: [
      "Perfil fictício criado exclusivamente para certificação visual e arquitetural deste boilerplate. Atuação simulada em estruturação de ofertas de entrada, páginas de conversão e processos enxutos de validação.",
      "Ao longo dos projetos demonstrativos, o foco sempre esteve em eliminar complexidade prematura: menos páginas redundantes, mais clareza de proposta e ciclos curtos de aprendizado com o público.",
    ],
    principles: [
      "Clareza vence volume de informação.",
      "Estrutura modular sobrevive a mudanças de campanha.",
      "Toda promessa precisa caber na realidade da entrega.",
    ],
    credentials: [
      { label: "Projetos mapeados (demo)", value: "42+" },
      { label: "Duração do encontro", value: "60 min" },
      { label: "Modelos de página", value: "4 fases" },
      { label: "Foco principal", value: "Validação" },
    ],
  },
  socialProof: {
    eyebrow: "Provas sociais demonstrativas",
    title: "Relatos ilustrativos do formato de apresentação",
    description:
      "Use o carrossel abaixo para navegar entre exemplos fictícios de feedback, demonstrando como o módulo de prova social funciona com teclado e leitores de tela.",
    notice:
      "Conteúdo 100% demonstrativo e fictício — nenhum depoimento ou métrica abaixo representa clientes reais.",
    metrics: [
      { value: "48h", label: "Ciclo sugerido de rascunho (demo)" },
      { value: "4", label: "Etapas diretas do método" },
      { value: "100%", label: "Adaptado para leitura mobile" },
      { value: "0", label: "Dependências externas pesadas" },
    ],
    testimonials: [
      {
        id: "t1",
        quote:
          "Eu tinha três ideias soltas e nenhum roteiro. Organizar a promessa antes de mexer no layout tirou todo o bloqueio para colocar a primeira versão no ar.",
        name: "Camila Duarte",
        role: "Consultora Independente · Exemplo fictício",
        resultTag: "Clareza de oferta",
      },
      {
        id: "t2",
        quote:
          "A divisão em etapas objetivas deixou muito mais fácil revisar o que realmente importava na página. Reduzimos texto sobrando e o fluxo ficou direto.",
        name: "Bruno Azevedo",
        role: "Designer de Produto · Exemplo fictício",
        resultTag: "Página mais objetiva",
      },
      {
        id: "t3",
        quote:
          "Gostei da abordagem sem fórmulas mágicas. O foco em testar demanda com estrutura simples evitou semanas gastas em ferramentas que não precisávamos.",
        name: "Marina Lopes",
        role: "Educadora Digital · Exemplo fictício",
        resultTag: "Execução enxuta",
      },
    ],
  },
  faq: {
    title: "Perguntas frequentes",
    items: [
      {
        question: "Este formulário envia meus dados para algum lugar?",
        answer:
          "Não. Esta landing page é um ambiente de validação arquitetural do boilerplate. Os formulários funcionam exclusivamente em modo demonstrativo no navegador.",
      },
      {
        question: "Preciso já ter audiência para aplicar o método?",
        answer:
          "O conteúdo demonstrativo aborda justamente estruturas enxutas para validação inicial, antes de investimentos pesados em tráfego ou automações complexas.",
      },
      {
        question: "Por que a página usa poucos recursos externos?",
        answer:
          "Para manter carregamento rápido, segurança (CSP estrita), compatibilidade com Static Export e facilidade de manutenção por qualquer desenvolvedor.",
      },
      {
        question: "Posso adaptar esta estrutura para outro nicho?",
        answer:
          "Sim. Todo o conteúdo vive em src/content/landing-page.ts e os estilos consomem tokens semânticos do Design System, permitindo trocar marca e paleta sem reescrever componentes.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Última chamada · Demo",
    title: "Pronto para sair com o esqueleto completo da sua oferta?",
    description:
      "Preencha o formulário demonstrativo para testar o fluxo de inscrição, validação de campos, máscara de telefone e confirmação de estado.",
    bullets: [
      "Validação instantânea com feedback acessível",
      "Máscara automática de WhatsApp no padrão brasileiro",
      "Cronograma expansível nativo zero-JS com navegação por teclado",
    ],
    agendaButtonLabel: "Abrir cronograma do aulão",
    formTitle: "Testar inscrição final (demo)",
    formDescription:
      "Nenhum dado é armazenado ou transmitido externamente.",
  },
  agendaModal: {
    title: "Cronograma do Aulão · 60 minutos",
    subtitle:
      "Distribuição objetiva de tempo para sair do papel com um plano claro.",
    blocks: [
      {
        minute: "00–12 min",
        title: "Diagnóstico e recorte",
        description: "Como isolar uma dor específica e descartar excesso de escopo.",
      },
      {
        minute: "12–28 min",
        title: "Desenho da oferta de entrada",
        description: "Estrutura de entregável, formato de consumo rápido e critério de valor.",
      },
      {
        minute: "28–46 min",
        title: "Anatomia da landing page",
        description: "Hero, prova, etapas, FAQ e CTA organizados para leitura escaneável.",
      },
      {
        minute: "46–60 min",
        title: "Validação e próximos passos",
        description: "Checklist de publicação e leitura qualitativa dos primeiros sinais.",
      },
    ],
    note: "Conteúdo demonstrativo para validação de modal acessível no boilerplate.",
  },
  profileOptions: [
    "Estou começando e quero estruturar minha primeira oferta",
    "Já tenho um serviço, mas quero criar um produto de entrada",
    "Quero simplificar uma página que não está convertendo",
    "Apenas explorando a estrutura demonstrativa",
  ],
  footer: {
    description:
      "Rota Encaixe — Landing page demonstrativa construída sobre a arquitetura real do WEB TEMPLATE (Next.js 16, React 19, Tailwind v4).",
    groups: [
      {
        title: "Navegação",
        links: [
          { label: "O Problema", href: "#problema" },
          { label: "Metodologia", href: "#etapas" },
          { label: "Especialista", href: "#especialista" },
          { label: "Resultados Demo", href: "#depoimentos" },
        ],
      },
      {
        title: "Recursos",
        links: [
          { label: "Perguntas frequentes", href: "#faq" },
          { label: "Formulário Hero", href: "#inscricao" },
          { label: "Formulário Final", href: "#inscricao-final" },
        ],
      },
      {
        title: "Certificação",
        links: [
          { label: "Modo demonstrativo local", href: "#inscricao" },
          { label: "Acessibilidade WCAG", href: "#faq" },
        ],
      },
    ],
    legalNotice:
      "Ambiente de validação técnica. Nenhum dado pessoal é coletado, armazenado ou enviado.",
  },
};
