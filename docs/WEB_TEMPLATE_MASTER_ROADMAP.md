Li o compilado das decisões e vou utilizá-lo como nossa referência principal. Também vou incorporar o que definimos depois sobre hospedagem, escopo dos sites e utilização da Hostinger Business.

Minha recomendação é organizar o projeto em 10 etapas principais, da estrutura inicial até a certificação do WEB TEMPLATE. Não será um checklist fechado de pequenas tarefas: será nosso roteiro mestre. Dentro de cada sprint poderemos criar subtarefas, dividir entregas e ajustar a implementação sem perder a direção.

Uma mudança importante em relação à proposta anterior: como decidimos começar do zero, não teremos uma sprint de auditoria de um projeto existente. A primeira etapa será a estruturação da base do projeto, incluindo a organização dos diretórios e a governança dos agentes.

# WEB TEMPLATE — Plano mestre de execução

# WEB TEMPLATE

Master Development Roadmap · v1.0

Objetivo: construir um boilerplate profissional, modular e orientado por IA para produzir sites institucionais e landing pages de alta qualidade.

Arquitetura

Next.js + React

Publicação padrão

Static Export

Hospedagem inicial

Hostinger Business

Direção

Design + SEO + Conversão

## 1. Visão geral das sprints

Sequência principal de desenvolvimento — os detalhes serão definidos antes de executar cada etapa.

1. W0 — Estruturação e fundação do projeto

   Criar o projeto do zero, organizar diretórios, configurar o ambiente e estabelecer as regras fundamentais.

   Fundação

   Entrega: repositório organizado, estrutura inicial e documentação fundamental.
2. W1 — Arquitetura técnica e estratégia de publicação

   Definir a arquitetura do Next.js, os perfis de deploy, as regras de compatibilidade estática e a configuração de hospedagem.

   Entrega: arquitetura técnica documentada e perfis de publicação definidos.
3. W2 — Agent Framework e organização das skills

   Construir a estrutura de agentes, papéis, skills modulares, workflows, regras e conhecimento técnico.

   Entrega: ambiente de desenvolvimento assistido por IA operacional e documentado.
4. W3 — Design System e identidade visual adaptativa

   Construir tokens, tipografia, espaçamento, componentes, layouts, padrões visuais e sistema de responsividade.

   Pilar estratégico

   Entrega: Design System flexível, reutilizável e capaz de atender diferentes identidades visuais.
5. W4 — Biblioteca de componentes e seções

   Criar componentes e composições reutilizáveis para Hero, serviços, benefícios, depoimentos, FAQ, contato, CTA e demais seções.

   Entrega: biblioteca de componentes e seções para acelerar a produção de sites.
6. W5 — SEO Engine completo

   Implementar SEO técnico, SEO local, metadados, dados estruturados, sitemap, robots, canonical, conteúdo e indexação.

   Pilar estratégico

   Entrega: infraestrutura de SEO completa e validável por projeto e página.
7. W6 — Conteúdo, conversão e integrações

   Implementar gerenciamento híbrido de conteúdo, CTAs, WhatsApp, formulários simples e integrações opcionais.

   Entrega: recursos comerciais configuráveis, sem obrigar a existência de backend próprio.
8. W7 — Performance, acessibilidade e segurança

   Otimizar carregamento, imagens, fontes, JavaScript, acessibilidade, validações e proteção dos recursos de contato.

   Entrega: aplicação otimizada e com critérios técnicos de qualidade verificados.
9. W8 — Templates iniciais e modelos de projetos

   Construir modelos de referência para sites institucionais, landing pages, clínicas, profissionais e negócios locais.

   Entrega: projetos-base que demonstrem a flexibilidade do boilerplate.
10. W9 — Testes, certificação e documentação final

    Executar auditoria geral, testes automatizados, validação dos deploys, revisão das skills e documentação de utilização.

    Marco final

    Entrega: WEB TEMPLATE certificado para iniciar projetos reais de clientes.

## 2. Estrutura inicial de diretórios

Como você destacou, vamos começar pela organização das pastas. Quero separar claramente quatro coisas:

1. O código que será utilizado nos sites dos clientes.
2. O ambiente que orienta os agentes de IA.
3. A documentação e o conhecimento do projeto.
4. Os modelos e configurações reutilizáveis.

A estrutura abaixo é nossa proposta de destino. Na W0, vamos criar a estrutura necessária, sem sair criando dezenas de arquivos vazios ou componentes prematuramente.

```
WEB-TEMPLATE/
│
├── .agents/
│   ├── roles/
│   ├── skills/
│   ├── workflows/
│   └── rules/
│
├── .ai-workspace/
│   ├── knowledge/
│   ├── templates/
│   ├── checklists/
│   ├── references/
│   └── reports/
│
├── docs/
│   ├── architecture/
│   ├── design-system/
│   ├── seo/
│   ├── deployment/
│   ├── development/
│   └── guides/
│
├── templates/
│   ├── institutional/
│   ├── landing-page/
│   ├── clinic/
│   ├── professional/
│   └── local-business/
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── motion/
│   │
│   ├── features/
│   │   ├── contact/
│   │   ├── whatsapp/
│   │   └── analytics/
│   │
│   ├── config/
│   ├── content/
│   ├── hooks/
│   ├── lib/
│   │   ├── seo/
│   │   ├── performance/
│   │   ├── analytics/
│   │   └── utils/
│   │
│   ├── styles/
│   └── types/
│
├── public/
│   ├── fonts/
│   ├── images/
│   └── icons/
│
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── accessibility/
│
├── scripts/
│
├── .github/
│   └── workflows/
│
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── next.config.ts
└── tsconfig.json
```

### Responsabilidade de cada área

| Diretório       | Responsabilidade                                            |
| --------------- | ----------------------------------------------------------- |
| `.agents`       | Papéis, skills, regras e workflows dos agentes              |
| `.ai-workspace` | Conhecimento, referências, relatórios e modelos de trabalho |
| `docs`          | Documentação técnica e operacional                          |
| `templates`     | Modelos de projetos e configurações iniciais                |
| `src`           | Código-fonte do WEB TEMPLATE                                |
| `public`        | Recursos estáticos                                          |
| `tests`         | Testes e auditorias                                         |
| `scripts`       | Automação de tarefas de desenvolvimento e publicação        |
| `.github`       | CI/CD e verificações automatizadas                          |

Uma distinção importante: `templates/` não será uma coleção de sites completos obrigatoriamente mantidos dentro do núcleo. Precisamos decidir a melhor estratégia para que os modelos possam ser utilizados como ponto de partida sem criar dependências desnecessárias entre eles.

## 3. Diretrizes que não poderão ser perdidas durante o desenvolvimento

Estas serão as regras permanentes do projeto.

| Diretriz                | Decisão                                       |
| ----------------------- | --------------------------------------------- |
| Tecnologia principal    | Next.js + React + TypeScript                  |
| Estilização             | Tailwind CSS                                  |
| Design                  | Adaptativo, sem identidade visual fixa        |
| Skills                  | Modulares e especializadas                    |
| Conteúdo                | Híbrido, com preferência por conteúdo local   |
| SEO                     | Completo                                      |
| Renderização            | Estática como padrão                          |
| Hospedagem inicial      | Hostinger Business                            |
| Backend                 | Mínimo ou inexistente                         |
| Formulários             | Preferencialmente WhatsApp ou serviço externo |
| CMS                     | Opcional                                      |
| Banco de dados          | Não obrigatório                               |
| Autenticação            | Fora do escopo                                |
| Multi-tenancy           | Fora do escopo                                |
| Aplicações empresariais | Fora do escopo                                |

Essas decisões seguem o compilado que você enviou, especialmente os pilares de design adaptativo, skills modulares, conteúdo híbrido e SEO completo.&#x20;

resumo das decisoes de arquitetura e tools.md



### Regra especial: compatibilidade de hospedagem

Teremos dois perfis principais de publicação:

- Static Export: prioridade para Hostinger Business, HostGator e hospedagens tradicionais compatíveis.
- Next.js Runtime: para Vercel ou ambientes que suportem a execução adequada do Next.js.

O perfil estático deverá ser testado de ponta a ponta. Não aceitaremos dependências acidentais de funcionalidades exclusivas do servidor.

Também não devemos confundir compatibilidade com hospedagem compartilhada com garantia de desempenho: o consumo e a estabilidade deverão ser monitorados na infraestrutura real.

## 4. Como vamos trabalhar em cada sprint

Quero estabelecer um padrão para evitar que os agentes implementem coisas fora do escopo.

Cada sprint deverá ter:

1. Objetivo: o problema que queremos resolver.
2. Escopo: o que será desenvolvido.
3. Dependências: o que precisa estar pronto antes.
4. Critérios de aceitação: como saberemos que terminou.
5. Validação: testes e inspeções necessários.
6. Relatório: arquivos modificados, decisões, resultados e pendências.

E uma regra fundamental:

Uma sprint não será considerada concluída apenas porque o agente terminou de escrever o código.

Precisamos de evidências de build, testes, funcionamento e documentação, conforme aplicável.

## 5. Marcos de conclusão do projeto

Para facilitar nosso acompanhamento, teremos cinco grandes marcos:

1. Fundação pronta — W0 a W2

   Estrutura, arquitetura e agentes preparados.
2. Identidade visual pronta — W3 e W4

   Design System e biblioteca de componentes funcionando.
3. Engines prontas — W5 a W7

   SEO, conteúdo, conversão, performance e acessibilidade implementados.
4. Modelos de projetos prontos — W8

   Starter kits demonstrando diferentes aplicações comerciais.
5. Template certificado — W9

   Testado, documentado e pronto para ser utilizado em projetos de clientes.

## 6. O que não vamos fazer

Para evitar que o projeto cresça desnecessariamente, algumas coisas ficarão fora do escopo inicial:

- Criar um CMS próprio.
- Construir um backend genérico.
- Criar um sistema de autenticação.
- Desenvolver painel administrativo.
- Implementar funcionalidades de ERP ou CRM.
- Criar dezenas de componentes sem necessidade comprovada.
- Instalar bibliotecas apenas porque são populares.
- Obrigar todos os sites a utilizar animações ou o mesmo estilo visual.

O objetivo é ter um núcleo enxuto, mas com capacidade de expansão.

## 7. Critério de conclusão do WEB TEMPLATE

Ao final da W9, deveremos conseguir:

- Iniciar um projeto de site a partir do WEB TEMPLATE.
- Configurar marca, cores, tipografia e identidade visual.
- Criar páginas institucionais e landing pages.
- Utilizar componentes e seções reutilizáveis.
- Configurar SEO por página e por negócio.
- Integrar WhatsApp e formulários.
- Trabalhar com conteúdo local ou CMS opcional.
- Gerar uma versão estática para hospedagem compartilhada.
- Publicar projetos em Vercel quando necessário.
- Executar auditorias de qualidade.
- Utilizar os agentes e suas skills para conduzir o desenvolvimento.

E, principalmente, conseguir fazer tudo isso sem precisar reconstruir a arquitetura a cada novo cliente.

# 8. Controle do planejamento

Minha sugestão é salvar este planejamento como documento mestre dentro do projeto:

`docs/WEB_TEMPLATE_MASTER_ROADMAP.md`

Ele será nossa referência permanente. Sempre que concluirmos uma sprint, atualizaremos o documento com:

- Status da sprint.
- Entregáveis concluídos.
- Decisões arquiteturais tomadas.
- Alterações no escopo.
- Pendências transferidas.
- Próxima sprint autorizada.

Também recomendo manter um `PROJECT_STATUS.md` separado, contendo apenas o estado atual do desenvolvimento. Assim, o roadmap permanece estável enquanto o status muda.

Planejamento mestre — WEB TEMPLATE v1.0

Etapas principais | 10 sprints

Escopo | Sites institucionais e landing pages

Primeira etapa | W0 — Estruturação

Estado | Planejamento definido

Minha recomendação: não começar a implementar Design System, SEO ou componentes agora. Primeiro executaremos a W0, criando a estrutura do repositório, estabelecendo as regras do projeto e organizando a documentação que orientará todos os agentes.

Assim teremos uma base organizada antes de construir qualquer funcionalidade.

---

## Controle de execução

### W0 — Estruturação e fundação

- **Status:** concluída
- **Entregáveis:** estrutura inicial, arquivos-base do Next.js, configuração
  inicial do Tailwind, governança mínima dos agentes, padrão de sprint,
  roadmap publicado e status do projeto.
- **Validação:** `npm install`, `npm run typecheck` e `npm run build` concluídos
  com sucesso; a rota inicial foi prerenderizada como estática.
- **Decisões:** a configuração detalhada dos perfis Static Export e Next.js
  Runtime permanece na W1; nenhum Design System, SEO ou biblioteca de seções
  foi antecipado.
- **Próxima sprint autorizada:** W1 — Arquitetura técnica e estratégia de
  publicação.

### W1 — Arquitetura técnica e estratégia de publicação

- **Status:** concluída
- **Entregáveis:** estratégia de renderização, matriz de compatibilidade,
  perfis Static Export/Runtime, arquitetura de conteúdo e decisões registradas.
- **Validação:** lint, typecheck, build estático, build Runtime e validações
  HTTP locais aprovados.
- **Limitações:** nenhum deploy real em Hostinger, HostGator ou Vercel foi
  realizado; o audit completo mantém vulnerabilidades transitivas de dev.
- **Relatório:** `SPRINT_W1_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W2 — Agent Framework e organização das skills.

### W2 — Agent Framework e organização das skills

- **Status:** concluída
- **Entregáveis:** manager, quatro papéis, 10 skills, 10 workflows, comandos
  OpenCode V2, knowledge base, governança e avaliação das referências externas.
- **Validação:** framework estrutural, lint, typecheck e builds Static/Runtime
  aprovados; cinco cenários controlados passaram.
- **Limitações:** a seleção é orientada por instruções, sem classificador
  determinístico externo; vulnerabilidades transitivas de dev continuam
  registradas.
- **Relatório:** `SPRINT_W2_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W3 — Design System e identidade visual
  adaptativa.

### W3 — Design System e identidade visual adaptativa

- **Status:** concluída
- **Entregáveis:** tokens primitivos/semânticos, identidade centralizada,
  tipografia, layout responsivo, componentes-base, motion acessível e laboratório
  com três identidades.
- **Validação:** lint, typecheck, validação de contratos, Static Export e
  Runtime aprovados; laboratório sem conteúdo publicado no Static Export e 404
  em Runtime de produção.
- **Limitações:** não há navegador automatizado disponível; revisão visual real
  manual permanece pendente e está documentada no relatório.
- **Relatório:** `SPRINT_W3_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W4 — Biblioteca de componentes e seções.

### W4 — Biblioteca de componentes e seções

- **Status:** concluída
- **Entregáveis:** componentes de navegação, 9 famílias de seções, contratos
  tipados, showcase interno, documentação e proteção de publicação.
- **Validação:** framework, Design System, componentes, lint, typecheck,
  Static Export e Runtime aprovados; laboratórios sem conteúdo publicado.
- **Limitações:** revisão visual manual em navegador continua pendente por falta
  de ferramenta disponível; nenhuma integração de formulário ou WhatsApp foi
  antecipada.
- **Relatório:** `SPRINT_W4_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W5 — SEO Engine completo.

### W5 — SEO Engine completo

- **Status:** concluída
- **Entregáveis:** configuração SEO central, Metadata API, canonical, sitemap,
  robots, JSON-LD, SEO local, social metadata, auditoria automatizada e
  documentação operacional.
- **Validação:** framework, Design System, componentes, lint, typecheck, builds
  Static/Runtime e endpoints SEO aprovados com domínio fixture.
- **Limitações:** não há integração de analytics/Search Console nem validação
  de domínio real; vulnerabilidades transitivas de dev e revisão visual manual
  permanecem registradas.
- **Relatório:** `SPRINT_W5_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W6 — Conteúdo, conversão e integrações.

### W6 — Conteúdo, conversão e integrações

- **Status:** concluída
- **Entregáveis:** conteúdo local tipado, configuração de CTAs, WhatsApp com
  mensagens pré-preenchidas, formulário configurável sem backend, validação
  acessível, analytics por adapter desligado por padrão, privacidade,
  documentação e showcase protegido.
- **Validação:** framework, Design System, componentes, SEO, lint, typecheck,
  validador de conversão, Static Export e Runtime aprovados.
- **Limitações:** nenhuma integração externa real, backend, CRM, e-mail
  transacional ou plataforma de consentimento foi implementado; homologação
  visual/manual, SEO real e vulnerabilidades transitivas permanecem pendentes.
- **Relatório:** `SPRINT_W6_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W7 — Refinamento, auditoria e preparação de
  starters.

### W7 — Performance, acessibilidade e segurança

- **Status:** concluída com limitações explícitas
- **Entregáveis:** auditorias estruturais separadas, orçamento de performance,
  documentação de Core Web Vitals, acessibilidade, headers Runtime/Static,
  revisão de ambiente, privacidade e dependências.
- **Validação:** scripts de performance, acessibilidade, segurança e auditoria
  geral aprovados; lint, typecheck e builds dos dois perfis serão registrados no
  relatório.
- **Limitações:** sem navegador automatizado para inspeção visual, axe ou
  métricas reais de LCP/INP/CLS; sete vulnerabilidades moderadas transitivas de
  dev permanecem sem correção segura.
- **Relatório:** `SPRINT_W7_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W8 — Starter kits e composição de projetos.

### W8 — Starter Kits e templates de projetos

- **Status:** concluída com limitações explícitas
- **Entregáveis:** catálogo tipado de kits institucional, landing page, clínica,
  profissional liberal e negócio local; compositor compartilhado, demos
  protegidas, documentação de inicialização, configuração e checklist.
- **Validação:** framework, Design System, componentes, SEO, conversão,
  performance, acessibilidade, segurança, auditoria geral, lint, typecheck e
  builds Static/Runtime aprovados.
- **Limitações:** navegador visual e medição real de LCP/INP/CLS continuam
  indisponíveis; sete vulnerabilidades moderadas transitivas de dev permanecem.
- **Relatório:** `SPRINT_W8_COMPLETION_REPORT.md`.
- **Próxima sprint autorizada:** W9 — Certificação, homologação e entrega final.

### W9 — Testes, certificação e documentação final

- **Status:** concluída com limitações externas explícitas
- **Entregáveis:** auditoria integrada W0–W8, matriz dos cinco kits, validação
  local consolidada, README atualizado, guia de início, troubleshooting, matriz
  de publicação, auditoria final e relatório de encerramento.
- **Validação:** validadores de framework, Design System, componentes, Starter
  Kits, SEO, conversão, performance, acessibilidade, segurança, builds Static e
  Runtime, lint e typecheck aprovados.
- **Limitações:** sem navegador para inspeção visual/Core Web Vitals, sem deploy
  externo e sete vulnerabilidades moderadas transitivas de desenvolvimento.
- **Relatório:** `SPRINT_W9_COMPLETION_REPORT.md`.
- **Auditoria final:** `WEB_TEMPLATE_FINAL_AUDIT.md`.
- **Estado:** desenvolvimento encerrado; uso comercial exige validação manual e
  homologação do projeto/provedor.
