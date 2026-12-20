# WEB TEMPLATE

Boilerplate modular para criar sites institucionais, landing pages, clínicas,
profissionais liberais e negócios locais com Next.js 16, React e TypeScript.

## Direção do projeto

- Design adaptativo, sem identidade visual fixa.
- SEO completo e orientado a cada projeto.
- Conteúdo local tipado como padrão; CMS não faz parte do núcleo.
- Publicação estática como prioridade para a Hostinger Business.
- Perfil Next.js Runtime disponível para ambientes compatíveis, como Vercel.
- Backend mínimo ou inexistente; autenticação, multi-tenancy e aplicações
  empresariais estão fora do escopo inicial.

## Documentação principal

- [Índice da Estrutura do Repositório](REPOSITORY_STRUCTURE.md)
- [Índice do Framework V2.2 (`v2.2.0`)](FRAMEWORK_INDEX.md)
- [Changelog do Framework (`v2.2.0`)](CHANGELOG.md)
- [Catálogo Operacional e Pre-flight (Registry)](AI_CAPABILITY_REGISTRY.md)
- [Matriz Contextual de Seleção](AI_RESOURCE_SELECTION_MATRIX.md)
- [Arquitetura de Comandos](AI_COMMANDS_ARCHITECTURE.md)
- [Guia Ambiental Windows/Sandbox](OPERATIONAL_ENVIRONMENT_GUIDE.md)
- [Status atual (WEB TEMPLATE)](PROJECT_STATUS.md)
- [Roadmap mestre](docs/WEB_TEMPLATE_MASTER_ROADMAP.md)
- [Catálogo AI Arsenal V2.2 (Referência Histórica)](AI_ARSENAL.md)
- [Governança WEB TEMPLATE](.agents/rules/PROJECT_GOVERNANCE.md)
- [Integrações MCP (Framework V2.2)](docs/development/MCP_INTEGRATIONS.md)
- [Padrão de sprint](docs/development/SPRINT_STANDARD.md)
- [Guia de início rápido](GETTING_STARTED.md)
- [Starter Kits](docs/starter-kits/README.md)
- [Arquitetura de publicação](docs/architecture/DEPLOYMENT_ARCHITECTURE.md)
- [Checklist comercial](docs/starter-kits/CHECKLIST.md)

## Estado atual

O núcleo do **WEB TEMPLATE** concluiu W0–W9, estabilização técnica (T1) e baseline de performance/readiness (T2), com Design System, componentes, SEO, conversão, segurança, 5 Starter Kits e testes reais via Playwright/`axe-core`/Lighthouse. O **Agent Framework V2.2** consolidou sua arquitetura agnóstica nas sprints A1–A4 e Final V2.2 (5 agentes canônicos, 29 skills e 12 comandos/workflows).

## Pré-requisitos e instalação

- Node.js compatível com Next.js 16.
- npm.

```bash
npm install
npm run dev
```

Selecione um Starter Kit pelo briefing em `src/starter-kits/catalog.ts`, adapte
`src/content/`, `src/config/site.ts`, `src/config/visual.ts`,
`src/config/seo.ts` e `src/config/conversion.ts`, removendo todo conteúdo de
demonstração antes da publicação.

## Validação e publicação

```bash
npm run validate:framework
npm run validate:design-system
npm run validate:components
npm run validate:starter-kits
npm run validate:seo
npm run validate:conversion
npm run audit:quality
npm run test:e2e
npm run audit:accessibility
npm run audit:lighthouse
npm run lint
npm run typecheck
```

Para hospedagem tradicional, use `npm run build:static` e envie `out/` para a
raiz pública. Para Runtime, use `npm run build:runtime` e `npm run start`.
Consulte o guia de publicação antes de escolher o perfil.

## Como usar o AI Development Framework (`v2.2.0`)

O framework é agnóstico e funciona tanto sobre o `WEB TEMPLATE` quanto em projetos independentes (SaaS, APIs, sites HTML/CSS/JS, React/Next.js próprios):

- **Ponto de entrada:** consulte [`FRAMEWORK_INDEX.md`](FRAMEWORK_INDEX.md) e [`AI_CAPABILITY_REGISTRY.md`](AI_CAPABILITY_REGISTRY.md) (disponibilidade real, pre-flight e fallbacks).
- **Novo projeto independente:** execute o comando `/init-project` (`.agents/workflows/init-project.md`) — o `manager` inspeciona primeiro o workspace, consulta o Registry/Matrix, monta o `Resource Selection Plan` e seleciona apenas as skills necessárias sob demanda.
- **Workflows e skills:** `12` pares em `.opencode/commands/` e `.agents/workflows/` e `29` skills em `.agents/skills/` (ex.: `/new-landing-page`, `/new-feature`, `/bugfix`, `/pre-deploy`).
- **Restrições ambientais (Windows/Sandbox):** consulte [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](OPERATIONAL_ENVIRONMENT_GUIDE.md) (`serena` desabilitada por WDAC, `rg` ausente no PATH → usar `Select-String`, `21st` `HTTP 401`, `higgsfield` exige autorização de créditos e bloqueio `EACCES 127.0.0.1` no sandbox).
- **Histórico de versão:** veja [`CHANGELOG.md`](CHANGELOG.md).
