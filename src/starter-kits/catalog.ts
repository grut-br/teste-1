import type { StarterKitConfig, StarterKitId } from "@/starter-kits/types";

const demo = "Demonstração fictícia — substitua por conteúdo aprovado antes da publicação.";

export const starterKitCatalog: Record<StarterKitId, StarterKitConfig> = {
  institutional: {
    id: "institutional",
    name: "Institucional",
    audience: "Empresas e organizações",
    description: "Uma base institucional para apresentar marca, capacidades e canais de contato com clareza.",
    theme: "editorial",
    pages: ["Home", "Sobre", "Serviços", "Contato"],
    navigation: [{ label: "Sobre", href: "#sobre" }, { label: "Serviços", href: "#servicos" }, { label: "Contato", href: "#contato" }],
    hero: { eyebrow: "Starter Kit institucional", title: "Uma presença digital clara para negócios que querem ser compreendidos.", description: demo, actions: [{ label: "Conhecer serviços", href: "#servicos" }, { label: "Entrar em contato", href: "#contato", variant: "quiet" }] },
    sections: [
      { id: "sobre", type: "about", title: "Contexto antes da oferta", description: demo, facts: [{ value: "01", label: "Núcleo de posicionamento" }, { value: "04", label: "Páginas sugeridas" }], variant: "editorial" },
      { id: "servicos", type: "features", title: "Serviços e capacidades", description: "Componha apenas o que o projeto realmente oferece.", items: [{ title: "Serviço principal", description: demo }, { title: "Apoio especializado", description: demo }, { title: "Atendimento próximo", description: demo }], variant: "list" },
      { id: "destaques", type: "stats", title: "Sinais de contexto", items: [{ value: "A", label: "Estrutura adaptável" }, { value: "B", label: "Conteúdo local" }] },
    ],
    cta: { title: "Defina a próxima conversa", description: demo, action: { label: "Falar com a equipe", href: "#contato" } },
    demoNotice: demo,
  },
  landing: {
    id: "landing",
    name: "Landing Page",
    audience: "Campanhas, serviços e captação",
    description: "Uma composição orientada a uma ação principal, sem obrigar uma sequência de cards.",
    theme: "technology",
    pages: ["Landing page"],
    navigation: [{ label: "Benefícios", href: "#beneficios" }, { label: "Como funciona", href: "#processo" }, { label: "Dúvidas", href: "#duvidas" }],
    hero: { eyebrow: "Starter Kit de conversão", title: "Uma proposta de valor que chega ao ponto certo.", description: demo, actions: [{ label: "Começar conversa", href: "#contato" }, { label: "Ver como funciona", href: "#processo", variant: "quiet" }] },
    sections: [
      { id: "beneficios", type: "features", title: "Benefícios da oferta", items: [{ title: "Clareza", description: demo }, { title: "Foco", description: demo }, { title: "Próximo passo", description: demo }], variant: "cards" },
      { id: "processo", type: "process", title: "Como funciona", steps: [{ title: "Entender", description: demo }, { title: "Escolher", description: demo }, { title: "Conversar", description: demo }] },
      { id: "duvidas", type: "faq", title: "Dúvidas frequentes", items: [{ question: "Para quem é esta oferta?", answer: demo }, { question: "Qual é o próximo passo?", answer: demo }] },
    ],
    cta: { title: "Uma ação principal, sem ruído", description: demo, action: { label: "Iniciar contato", href: "#contato" } },
    demoNotice: demo,
  },
  clinic: {
    id: "clinic",
    name: "Clínica",
    audience: "Clínicas e estabelecimentos de saúde",
    description: "Uma base acolhedora para organizar especialidades, atendimento e agendamento sem inventar dados clínicos.",
    theme: "clinic",
    pages: ["Home", "A clínica", "Especialidades", "Atendimento", "Contato"],
    contactAnchor: "agendamento",
    navigation: [{ label: "A clínica", href: "#clinica" }, { label: "Especialidades", href: "#especialidades" }, { label: "Agendamento", href: "#agendamento" }],
    hero: { eyebrow: "Starter Kit para saúde", title: "Informação acolhedora para orientar o próximo passo de cuidado.", description: demo, actions: [{ label: "Solicitar agendamento", href: "#agendamento" }, { label: "Conhecer a clínica", href: "#clinica", variant: "quiet" }] },
    sections: [
      { id: "clinica", type: "about", title: "A clínica antes das credenciais", description: demo, facts: [{ value: "—", label: "Endereço a configurar" }, { value: "—", label: "Horários a validar" }] },
      { id: "especialidades", type: "features", title: "Especialidades e serviços", description: "Cadastre somente especialidades e procedimentos realmente oferecidos.", items: [{ title: "Especialidade demonstrativa", description: demo }, { title: "Atendimento demonstrativo", description: demo }], variant: "cards" },
      { id: "processo", type: "process", title: "Como solicitar atendimento", steps: [{ title: "Escolha o canal", description: demo }, { title: "Compartilhe a necessidade", description: demo }, { title: "Aguarde a confirmação", description: "O template não confirma consultas automaticamente." }] },
    ],
    cta: { title: "Facilite o primeiro contato", description: demo, action: { label: "Solicitar agendamento", href: "#agendamento" } },
    demoNotice: demo,
  },
  professional: {
    id: "professional",
    name: "Profissional liberal",
    audience: "Especialistas e autônomos",
    description: "Uma apresentação autoral para comunicar experiência, áreas de atuação e formas de contato sem exageros.",
    theme: "editorial",
    pages: ["Home", "Perfil", "Áreas de atuação", "FAQ", "Contato"],
    navigation: [{ label: "Perfil", href: "#perfil" }, { label: "Atuação", href: "#atuacao" }, { label: "Contato", href: "#contato" }],
    hero: { eyebrow: "Starter Kit autoral", title: "Autoridade construída com contexto, não com promessas.", description: demo, actions: [{ label: "Conhecer atuação", href: "#atuacao" }, { label: "Conversar", href: "#contato", variant: "quiet" }] },
    sections: [
      { id: "perfil", type: "about", title: "Uma apresentação profissional", description: demo, facts: [{ value: "—", label: "Experiência a validar" }, { value: "—", label: "Credenciais a fornecer" }], variant: "editorial" },
      { id: "atuacao", type: "features", title: "Áreas de atuação", items: [{ title: "Área demonstrativa", description: demo }, { title: "Serviço consultivo", description: demo }, { title: "Projeto sob medida", description: demo }], variant: "editorial" },
      { id: "duvidas", type: "faq", title: "Perguntas frequentes", items: [{ question: "Como funciona o primeiro contato?", answer: demo }, { question: "Quais informações devo enviar?", answer: demo }] },
    ],
    cta: { title: "Abra uma conversa com contexto", description: demo, action: { label: "Entrar em contato", href: "#contato" } },
    demoNotice: demo,
  },
  "local-business": {
    id: "local-business",
    name: "Negócio local",
    audience: "Estabelecimentos e serviços regionais",
    description: "Uma vitrine local para combinar oferta, visita e canais de contato sem obrigar mapa ou galeria.",
    theme: "technology",
    pages: ["Home", "Serviços", "Galeria", "Horários", "Localização", "Contato"],
    navigation: [{ label: "Serviços", href: "#servicos" }, { label: "Galeria", href: "#galeria" }, { label: "Visite", href: "#visite" }],
    hero: { eyebrow: "Starter Kit local", title: "Uma presença regional que ajuda pessoas a decidir visitar ou conversar.", description: demo, actions: [{ label: "Ver serviços", href: "#servicos" }, { label: "Como chegar", href: "#visite", variant: "quiet" }] },
    sections: [
      { id: "servicos", type: "features", title: "Produtos e serviços", items: [{ title: "Oferta demonstrativa", description: demo }, { title: "Atendimento local", description: demo }, { title: "Experiência próxima", description: demo }], variant: "cards" },
      { id: "galeria", type: "gallery", title: "Galeria opcional", items: [{ label: "Imagem demonstrativa", description: demo }, { label: "Espaço demonstrativo", description: demo }, { label: "Detalhe demonstrativo", description: demo }], variant: "feature" },
      { id: "visite", type: "stats", title: "Informações para a visita", items: [{ value: "—", label: "Horário a validar" }, { value: "—", label: "Endereço a fornecer" }] },
    ],
    cta: { title: "Escolha seu próximo canal", description: demo, action: { label: "Falar pelo WhatsApp", href: "#contato" } },
    demoNotice: demo,
  },
};

export const starterKitIds = Object.keys(starterKitCatalog) as StarterKitId[];
