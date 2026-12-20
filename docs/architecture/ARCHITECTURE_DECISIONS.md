
## ADR-W2-001 — Convenções nativas do OpenCode V2

O framework usa `.agents/skills/**/SKILL.md` para skills compatíveis e
`.opencode/agents/*.md`/`opencode.jsonc` para agentes reais. Workflows têm
documentação em `.agents/workflows/` e comandos invocáveis em
`.opencode/commands/`. Isso segue a descoberta documentada do OpenCode V2.

## ADR-W2-002 — Orquestração por seleção mínima

O manager classifica a tarefa em MICRO, STANDARD, COMPLEX ou REVIEW e escolhe
skills pelo domínio. Não existe fan-out obrigatório nem classificador externo;
isso mantém o boilerplate simples e reduz contexto e custo.

## ADR-W2-003 — Referências externas sem instalação automática

Taste, Hallmark, Frontend Design, Impeccable, Emil e Vercel foram avaliados.
Suas ideias podem orientar skills locais, mas nenhum pacote ou cópia integral
foi incorporado. A decisão detalhada está em `.ai-workspace/references/`.

## ADR-W3-001 — Tokens semânticos em CSS custom properties

Componentes consomem tokens semânticos em `src/styles/globals.css`; valores
primitivos e seletores de identidade ficam separados. Isso permite alterar
composição, tipo, densidade e superfícies sem duplicar componentes ou adicionar
um provedor de temas.

## ADR-W3-002 — Laboratório somente para desenvolvimento

`/design-system` usa `notFound()` quando `NODE_ENV` é production. Next.js ainda
pode emitir um arquivo físico de rota 404 no Static Export, então os scripts
validam que o conteúdo do laboratório não aparece no artefato e que Runtime
responde HTTP 404. Isso evita publicação acidental sem exigir middleware ou
backend.

## ADR-W4-001 — Seções por contrato de conteúdo

Seções recebem dados tipados por props em `src/types/sections.ts`; não armazenam
copy de cliente, integrações ou SEO. Variantes representam composições úteis e
não identidades fechadas.

## ADR-W4-002 — Interatividade mínima

Somente `Header` é Client Component, pois controla abertura do menu mobile.
`FAQSection` usa `<details>` nativo; demais layout e seções permanecem Server
Components. Isso reduz JavaScript e preserva Static Export.

## ADR-W4-003 — Showcase bloqueado em produção

As rotas `/components` e `/design-system` chamam `notFound()` em produção. Os
validadores verificam que o conteúdo não aparece em `out/` e que o Runtime
responde HTTP 404, mantendo o laboratório fora da publicação de clientes.

## ADR-W5-001 — SEO centralizado e sem dados inventados

SEO vive em `src/config/seo.ts` e `src/lib/seo/`. O domínio é fornecido por
`NEXT_PUBLIC_SITE_URL` ou `siteConfig.url`; sem domínio público válido, canonical
e URLs absolutas não são fabricadas. Dados locais, logo, horários e credenciais
são opcionais e só entram quando fornecidos.

## ADR-W5-002 — Sitemap e robots force-static

As Metadata Routes usam `dynamic = "force-static"`, necessário para o Next.js
16 no Static Export. O mesmo código é servido pelo Runtime, sem API route ou
backend próprio.

## ADR-W5-003 — JSON-LD por geradores específicos

Organization, LocalBusiness, Service, WebSite e BreadcrumbList têm geradores
reutilizáveis. MedicalBusiness/Physician só devem ser escolhidos quando os dados
reais justificarem. Nenhuma avaliação, preço, credencial ou resultado é criado
automaticamente.

## ADR-W6-001 — Conversão local sem backend

O fluxo padrão valida localmente, monta um resumo mínimo e abre o WhatsApp para
que o visitante confirme o envio. Não há promessa de envio bem-sucedido,
persistência, CRM ou endpoint próprio. A escolha mantém Static Export e permite
substituir o destino por adapter futuro.

## ADR-W6-002 — Analytics por adapter e desligado por padrão

Eventos são enviados somente a um adapter configurado; a configuração inicial é
`enabled: false` e `provider: "none"`. A taxonomia não inclui conteúdo de
formulários nem dados pessoais. O evento `form_submit_intent` representa apenas
a intenção de abrir o destino, não uma confirmação de envio.

## ADR-W6-003 — Validação manual tipada

Zod não estava instalado. Foi adotada validação manual tipada, com limites,
mensagens acessíveis e sem nova dependência. A decisão é reversível caso um
backend ou contrato externo futuro exija um schema compartilhado.

## ADR-W6-004 — Showcase de conversão protegido

`/conversion` é uma demonstração interna com número fictício explícito e chama
`notFound()` em produção. Os validadores Static Export e Runtime verificam que o
conteúdo não é publicado nem servido.

## ADR-W7-001 — Headers por perfil de publicação

Runtime aplica headers de segurança em `next.config.ts`; Static Export recebe
uma configuração Apache em `public/.htaccess`. A CSP é conservadora e deve ser
revisada quando um projeto adicionar analytics, fontes ou origens externas.
Static Export não pode aplicar headers HTTP sozinho.

## ADR-W7-002 — Auditorias sem dependências de navegador

O ambiente não possui Chromium, Playwright, axe, Lighthouse ou pa11y. Foram
criados validadores estruturais separados para performance, acessibilidade e
segurança, sem simular métricas de navegador ou conformidade WCAG. A inspeção
visual manual e Core Web Vitals reais permanecem limitações explícitas.

## ADR-W7-003 — Não forçar correção transitiva

`npm audit` mantém sete vulnerabilidades moderadas em tooling, na cadeia
`eslint-config-next` → `typescript-eslint` → `minimatch`; `npm audit --omit=dev`
permanece limpo. O `npm audit fix --dry-run` não apresentou atualização segura
aplicável sem alterar a cadeia; nenhum override arbitrário foi adicionado.

## ADR-W8-001 — Starter Kits como catálogo tipado e compositor único

Os cinco kits vivem em `src/starter-kits/catalog.ts` e usam
`StarterKitPage.tsx` para compor os contratos existentes de seções, identidade,
SEO e conversão. Não foram criados cinco aplicações, monorepo ou cópias de
componentes. A estratégia permite trocar conteúdo e composição sem alterar a
infraestrutura transversal.

## ADR-W8-002 — Demos internas protegidas e sem CLI

As rotas `/starter-kits` e `/starter-kits/[kit]` são apenas demonstrações de
desenvolvimento e chamam `notFound()` em produção. Um CLI não foi criado: o
catálogo tipado e a configuração local são menores, mais transparentes e mais
compatíveis com Windows e Static Export. A necessidade de geração repetitiva
deve ser comprovada antes de adicionar script.

## ADR-W8-003 — Kit escolhido por briefing

O setor não determina sozinho o starter. A seleção considera objetivo,
complexidade, intenção comercial, conteúdo disponível, identidade e perfil de
deploy. O catálogo oferece referências editoriais; páginas e seções permanecem
opcionais.

## ADR-W9-001 — Encerramento sem certificação externa fictícia

W9 consolida evidências locais, mas não transforma validações estruturais em
homologação visual, Core Web Vitals, conformidade WCAG ou certificação de
segurança. Sem navegador e sem deploy autorizado, essas etapas permanecem
pendentes e devem ser executadas por projeto/provedor.

## ADR-W9-002 — Documentação como contrato operacional

O README raiz, `GETTING_STARTED.md`, deployment architecture, troubleshooting e
checklists de Starter Kits são a entrada operacional para novos desenvolvedores.
Não foi criado um gerador adicional; a documentação aponta para os validadores
existentes e mantém Static Export como caminho prioritário.

## ADR-V2.2-001 — Integração dos MCPs 21st.dev e Higgsfield no Ambiente de Agentes

- **Contexto:** Evolução do Agent Framework de V2.1.0 para V2.2 para acelerar a descoberta/adaptação de componentes de UI (`21st.dev MCP`) e permitir a produção/tratamento de mídia visual (`Higgsfield MCP`) sem alterar o código de produção nem adicionar dependências ao `package.json` do boilerplate.
- **Decisão:**
  1. Configurar ambos os servidores MCP (`https://21st.dev/api/mcp` e `https://mcp.higgsfield.ai/mcp`) em `opencode.jsonc`, no plugin de workspace `.agents/plugins/mcp-integrations/mcp_config.json` e na configuração global do Antigravity (`~/.gemini/config/mcp_config.json`).
  2. Manter o `@21st-dev/cli` global e sincronizar as 8 skills oficiais verificadas (`21st-*`) em `.agents/skills/`.
  3. Atribuir a função de **Visual / Creative Agent** ao papel existente `design-specialist` (preservando os 5 papéis canônicos do Framework) e autorizar o `frontend-specialist` a pesquisar e adaptar componentes via 21st.dev.
  4. Exigir autorização explícita do usuário antes de qualquer chamada ao Higgsfield MCP ou geração AI hospedada que consuma créditos.
- **Alternativas consideradas:** Criar um sexto subagente exclusivo para mídia (rejeitado por aumentar a complexidade de orquestração e quebrar a invariante de 5 papéis); instalar SDKs dos serviços no `package.json` (rejeitado por poluir o runtime do site).
- **Impactos e Reversão:** Zero impacto no bundle ou nas rotas de produção. Qualquer integração pode ser desativada definindo `"disabled": true` em `opencode.jsonc` ou removendo a entrada correspondente em `mcp_config.json`.

## ADR-V2.2-002 — Otimização de Contexto, Context7, Serena e Repomix

- **Contexto:** Necessidade de reduzir o consumo de tokens de instruções base nos agentes e fornecer recuperação de documentação atualizada (`Context7`), navegação semântica (`Serena`) e preparação de contexto sob demanda (`Repomix`).
- **Decisão:**
  1. Remover `".agents/workflows/*.md"` do array global `"instructions"` em `opencode.jsonc`, mantendo apenas `["FRAMEWORK_INDEX.md", ".agents/rules/*.md"]` sempre carregados e lendo workflows/skills sob demanda (**Framework First, Skills Second** + **Fast Track** para microtarefas).
  2. Integrar `context7` (`https://mcp.context7.com/mcp`), `repomix` (`repomix --mcp` + `repomix.config.json`) e `serena` (`uvx --from git+https://github.com/oraios/serena serena start-mcp-server`).
- **Impactos e Reversão:** Redução imediata do contexto fixo injetado em cada turno de todos os agentes, separação clara entre busca semântica (Serena) e empacotamento amplo (Repomix) e proteção contra vazamento de segredos via `repomix.config.json`.

## ADR-V2.2-003 — Engenharia de Qualidade em Navegador Real (Playwright, axe-core, Lighthouse CI) e Animação Seletiva

- **Contexto:** Até a W9, o ambiente não possuía suíte automatizada de navegador configurada, limitando as validações a scripts estáticos. Além disso, era necessário definir diretrizes para GSAP, Motion e Rive sem inflar o bundle do boilerplate.
- **Decisão:**
  1. Adotar **Playwright CLI** (`@playwright/test` em `devDependencies`, usando Google Chrome local via `channel: "chrome"`) em vez do Playwright MCP para economizar contexto dos agentes e validar os viewports de **1440px, 768px, 375px e 320px** (`npm run test:e2e`).
  2. Integrar **`@axe-core/playwright`** (`npm run audit:accessibility`) para detectar e classificar problemas de acessibilidade por severidade (`critical`, `serious`, `moderate`, `minor`).
  3. Integrar **Lighthouse CI** (`@lhci/cli` global + `lighthouserc.json` + `npm run audit:lighthouse`) auditando Performance, Accessibility, Best Practices e SEO sobre o artefato estático.
  4. Documentar **GSAP + ScrollTrigger**, **Motion** e **Rive** em `AI_ARSENAL.md` e na skill `motion-design` como tecnologias de **disponibilidade seletiva por projeto**, mantendo `dependencies` do boilerplate restrito a `next`, `react` e `react-dom`.
- **Impactos e Reversão:** Zero bytes adicionados ao bundle de produção (`npm audit --omit=dev` permanece com 0 vulnerabilidades), com cobertura real de navegador para E2E, WCAG automatizado e Lighthouse.

## ADR-T1-001 — Estabilização de build Turbopack no Windows com `workerThreads`

- **Contexto:** Na Sprint T1, o build padrão com Next.js `16.4.6` (Turbopack) e `@tailwindcss/postcss` `4.3.5` falhou em `src/styles/globals.css` em ambiente restrito no Windows com `TurbopackInternalError` (`creating new process -> node process exited before we could connect to it with exit code: 0`), devido à estratégia padrão `childProcesses` tentar abrir pool de subprocessos comunicando por socket loopback local (`127.0.0.1`), bloqueado em execuções sandboxed (evidenciado também por `EACCES 127.0.0.1`).
- **Decisão:** Configurar `experimental: { turbopackPluginRuntimeStrategy: "workerThreads" }` em `next.config.ts`, mantendo Turbopack ativo para CSS/PostCSS e ambos os perfis (`Static Export` e `Runtime`).
- **Alternativas consideradas:** Regredir para Webpack (`--webpack`, rejeitado por abrir mão do bundler padrão do Next.js 16) ou depender exclusivamente de execução sem sandbox (rejeitado por fragilizar CI/ambientes restritos).
- **Impactos e Reversão:** Compatível com Node.js `v24.11.1` (abaixo da faixa `>= 24.13.1` onde há fallback automático no Next.js). Reversível removendo a chave em `next.config.ts`.

## ADR-T1-002 — Fixação de versões em `package.json` e saneamento seguro de vulnerabilidades

- **Contexto:** `package.json` declarava dependências centrais como `"latest"` (`next`, `react`, `react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `typescript`, `@types/*`) e `npm audit` reportava 8 vulnerabilidades de desenvolvimento (`1` crítica em `cross-spawn@7.0.6` via `eslint@^9.39.5` e `7` moderadas em `typescript-eslint` / `minimatch` via `eslint-config-next@^16.4.6`).
- **Decisão:** Fixar todas as dependências `"latest"` às versões exatas já homologadas no `package-lock.json` e executar `npm audit fix` (sem `--force` e sem `overrides` arbitrários), atualizando apenas `cross-spawn` (`7.0.6 -> 7.1.2`) e a cadeia `typescript-eslint` (`8.72.2 -> 8.74.0`) / `minimatch` (`10.2.6 -> 11.0.10`), além de validar reprodutibilidade com `npm ci`.
- **Impactos e Reversão:** `npm audit` e `npm audit --omit=dev` passaram a reportar `0` vulnerabilidades, preservando `eslint`, `typecheck`, builds e Playwright íntegros.

## ADR-T1-003 — Política unificada de Content Security Policy (CSP) entre Runtime e Static Export

- **Contexto:** O perfil Static Export possuía CSP em `public/.htaccess`, mas o perfil Next.js Runtime (`src/config/security.ts`) não emitia o header `Content-Security-Policy`, nem contemplava explicitamente `frame-src` e `media-src`.
- **Decisão:** Centralizar a geração da CSP em `src/config/security.ts` (`securityCspOrigins`, `buildContentSecurityPolicy`, `productionContentSecurityPolicy`, `contentSecurityPolicy`) e incluí-la em `runtimeSecurityHeaders`, espelhando a política exata de produção em `public/.htaccess`. Em desenvolvimento (`NODE_ENV !== "production"`), o Runtime acrescenta apenas `'unsafe-eval'` em `script-src` e `ws: wss:` em `connect-src` para Fast Refresh/HMR, mantendo a política de produção estrita (`default-src 'self'; ...; object-src 'none'; frame-ancestors 'none'; frame-src 'none'; media-src 'self'`).
- **Impactos e Reversão:** Paridade auditada automaticamente por `scripts/validate-security.mjs` e `scripts/validate-runtime.mjs`. Projetos derivados devem declarar novas origens autorizadas em `securityCspOrigins` e replicar em `public/.htaccess` conforme `docs/security/HEADERS.md`.

## ADR-T1-004 — Governança de analytics e parametrização de rotas/validadores

- **Contexto:** `trackEvent` em `src/lib/analytics/events.ts` disparava eventos ignorando `conversionConfig.analytics.enabled` e `requiresConsent`; o Starter Kit `landing` apontava `#beneficios` para seção sem âncora correspondente (`#servicos`); `robots.ts` não bloqueava `/conversion` e `/starter-kits`; e `validate-seo.mjs` / `validate-static.mjs` exigiam strings hardcoded (`"WEB TEMPLATE"`, `"https://www.example.com/"`).
- **Decisão:**
  1. Fazer `trackEvent` validar `canTrackAnalytics()` (`enabled` + consentimento via `setAnalyticsConsent`/`hasConsent`), retornando `boolean` e preservando filtragem de PII.
  2. Adicionar `id` explícito em `StarterKitSection` e `contactAnchor` em `StarterKitConfig` (`src/starter-kits/types.ts`, `catalog.ts`, `StarterKitPage.tsx`) com verificação automática em `validate-starter-kits.mjs`.
  3. Bloquear `/conversion` e `/starter-kits` em `src/app/robots.ts` sem bloquear páginas comerciais.
  4. Extrair `readProjectSiteConfig` em `scripts/lib/site-config.mjs` para parametrizar `validate-seo.mjs` e `validate-static.mjs`.
- **Impactos e Reversão:** Previne coleta acidental sem consentimento, elimina links quebrados nos kits, impede indexação indevida de demos internas e torna os validadores portáveis para projetos derivados.

## ADR-T2-001 — Metodologia de Baseline Lighthouse e Separação de Orçamento de JS

- **Contexto:** Na Sprint T2 era necessário estabelecer uma baseline real de Lighthouse e Core Web Vitals (Desktop e Mobile) para a Homepage `/` e para os 5 Starter Kits, sem violar `ADR-W8-002` (que retorna `notFound()` / `HTTP 404` em produção nos Starter Kits) e sem confundir o orçamento total de chunks compilados (`604.9 KiB` em `.next/static/chunks`) com o JavaScript efetivamente carregado por uma rota.
- **Decisão:**
  1. Auditar `/` em **build de produção** (`out/`, Static Export) via `lhci autorun` com **3 execuções** por perfil (Desktop e Mobile), extraindo a mediana de cada métrica.
  2. Auditar os 5 Starter Kits em servidor local `next dev` (2 execuções por perfil: Desktop e Mobile) via flag opt-in `--include-starter-kits` / `LH_INCLUDE_STARTER_KITS=1` em `scripts/audit-lighthouse.mjs`, rotulando explicitamente que o bundle não minificado de desenvolvimento (`815.5 KiB`) e o bloqueio `noindex` (`SEO=63`) decorrem da proteção `ADR-W8-002`.
  3. Separar nos relatórios o **JS transferido por rota** (`133.4 KiB` em `/` produção) do **total de chunks compilados** (`604.9 KiB`), e diferenciar **INP de campo** (exige interação real de usuários) dos proxies laboratoriais (`TBT` e `Max Potential FID`).
- **Impactos e Reversão:** Preserva integralmente a proteção de produção dos Starter Kits (`validate:static` e `validate:runtime` intactos) e estabelece histórico reproduzível em `reports/lighthouse/`.

## ADR-T2-002 — Correções Genéricas em `src/styles/globals.css` (Especificidade `.ds-link`, `.starter-kit-demo` e Overflow em 320px)

- **Contexto:** A auditoria real da Sprint T2 (Lighthouse, capturas em navegador, inspeção nos 5 viewports e `axe-core` ampliado nos 5 Starter Kits) revelou três defeitos reais de núcleo genérico em `src/styles/globals.css`:
  1. **P1 (`color-contrast` / legibilidade):** `.ds-link` era declarado após `.ds-button--primary` com a mesma especificidade, sobrescrevendo `color: var(--color-primary-contrast)` em links estilizados como botão (`Hero` `ActionLinks`, `Header` CTA e `CTASection`).
  2. **P1 (`color-contrast` `serious` no `axe-core` e `A11y=95/96` no Lighthouse em `landing` e `local-business`):** `.starter-kit-demo` não definia `background: var(--color-background)` nem `color: var(--color-foreground)`, fazendo o texto claro do tema escuro `technology` ser renderizado sobre o fundo claro (`#f7faf8`) herdado de `<body data-theme="clinic">`.
  3. **P0 (Overflow horizontal `343 > 320` em `/starter-kits/institutional` a `320px`):** `--type-display` com mínimo `2.6rem` (`41.6px`) sem `overflow-wrap: break-word` e `min-width: 0` em colunas de grid causava estouro horizontal em títulos longos no viewport de `320px`.
- **Decisão (seguindo os 5 critérios de alteração genérica):** Ajustar exclusivamente `src/styles/globals.css`:
  - Trocar `.ds-link` / `.ds-link:hover` para `.ds-link:not(.ds-button)` e adicionar `text-decoration: none` em `.ds-button`.
  - Definir `background: var(--color-background); color: var(--color-foreground); min-height: 100svh;` (e tokens de fonte/corpo) em `.starter-kit-demo`.
  - Ajustar `--type-display` para `clamp(2rem, 7vw, 5.8rem)`, adicionar `overflow-wrap: break-word` em `.ds-heading` e `min-width: 0` em `.hero__grid > *, .about-section__grid > *`.
- **Impactos e Reversão:** Zero alterações em componentes React, contratos de Starter Kits ou Agent Framework. Eliminou 100% dos achados P0/P1 nos 5 viewports e zerou todas as violações WCAG 2.2 AA (`11/11` no `axe-core`, `A11y=100` em todas as rotas no Lighthouse).

## ADR-A1-001 — Sistema Operacional de Descoberta do Arsenal (Registry, Matrix, Pre-flight e Comandos Operacionais)

- **Contexto:** A auditoria da Sprint A1 (`AI_ARSENAL_AUDIT_REPORT.md`) comprovou que, embora o Framework V2.2 possuísse 27 skills, 5 MCPs configurados, 11 comandos e 11 workflows, os comandos em `.opencode/commands/` eram stubs passivos de 1 linha sem verificação real de disponibilidade nem política de fallback. No ambiente real, `serena` estava `"disabled": true` (WDAC `os error 4551`), `21st` CLI retornava `HTTP 401` (e MCP aguardava sign-in) e `higgsfield` MCP aguardava OAuth 2.1, enquanto agentes e workflows instruíam seu uso incondicional.
- **Decisão:**
  1. Criar `AI_CAPABILITY_REGISTRY.md` (catálogo operacional vivo com protocolo de Pre-flight, instruções de uso, limitações, fallbacks explícitos e `Resource Usage Log`) e `AI_RESOURCE_SELECTION_MATRIX.md` (matriz por tipo de projeto e classificação de tarefa + template obrigatório `Resource Selection Plan`), sem apagar `AI_ARSENAL.md`.
  2. Publicar `AI_COMMANDS_ARCHITECTURE.md` e reformular os comandos em `.opencode/commands/*.md` e os agentes (`.opencode/agents/*.md`, `opencode.jsonc`, `.agents/roles/*.md`) como roteadores enxutos com carregamento progressivo por referência.
  3. Ampliar `scripts/validate-agent-framework.mjs` para exigir a presença dos novos artefatos e o vínculo explícito de cada comando ao seu workflow e registry/fallback.
- **Impactos e Reversão:** Elimina uso simulado de ferramentas indisponíveis, reduz carregamento cego de `references/` pesadas (até ~491k tokens no Repomix sem filtro) e preserva 100% das 27 skills e da invariante V2.2.

## ADR-A1-002 — Independência Arquitetural (`init-project`) e Direção de Arte em 7 Fases (`new-landing-page`)

- **Contexto:** Os workflows existentes assumiam caminhos exclusivos do WEB TEMPLATE (`src/config/*`, `src/content/*`, `build:static`) e `new-landing-page.md` (10 linhas) omitia pesquisa visual, definição de direção de arte, exploração alternativa de Hero e inspeção visual qualitativa. Adicionalmente, a invariante `readdirSync(".opencode/agents").length === 5` impede criar um 6º arquivo de agente para Backend/Arquitetura/Segurança nesta sprint sem quebrar compatibilidade V2.2.
- **Decisão:**
  1. Criar `.agents/workflows/init-project.md` e `.opencode/commands/init-project.md` para inicializar SaaS, ERPs, APIs, dashboards, apps ou projetos existentes de forma totalmente independente do WEB TEMPLATE, com `Resource Selection Plan` obrigatório em 11 passos.
  2. Reformular `.agents/workflows/new-landing-page.md` em **7 Fases explícitas** (Pesquisa Visual → Direção de Arte → Exploração de 2–3 alternativas de Hero → `Resource Selection Plan` → Implementação → Inspeção Visual `320`–`1440px` → Refinamento com critério qualitativo sem nota numérica inventada).
  3. Preservar os **5 papéis canônicos** em `.opencode/agents/` nesta sprint, atribuindo ao `manager` (+ `context7` MCP) a coordenação explícita de arquitetura backend/DB/segurança com registro transparente da lacuna. *Proposta arquitetural futura:* caso projetos full-stack recorrentes exijam subagente dedicado, avaliar em sprint futura (mediante aprovação) a adição de `backend-specialist` / `security-architect` atualizando a invariante de contagem em `validate-agent-framework.mjs`.
- **Impactos e Reversão:** Torna o Agent Framework utilizável tanto no WEB TEMPLATE quanto em qualquer projeto externo sem reconstruir a base V2.2.

## ADR-A1.1-001 — Estratégia Full-Stack Mínima (`manager` + 2 Skills Coesas) Preservando 5 Papéis

- **Contexto:** Projetos independentes (SaaS, ERP, APIs) requerem cobertura estruturada para os 12 domínios full-stack (APIs, backend, banco de dados, modelagem relacional, autenticação, RBAC, sessões, validação server-side, segurança aplicada OWASP, integrações, testes server-side e observabilidade), que `Context7` sozinho não supre. Ao mesmo tempo, `scripts/validate-agent-framework.mjs` impõe `5` papéis em `.opencode/agents/` e criar 5 skills granulares geraria sobreposição excessiva.
- **Decisão:** Adotar a **Opção A + C mínima** (`FULLSTACK_CAPABILITY_GAP_ANALYSIS.md`):
  1. Preservar os **5 papéis canônicos** em `.opencode/agents/` e `.agents/roles/` (mantendo 100% da compatibilidade V2.2 com OpenCode e Antigravity).
  2. Evoluir o `manager` e `/init-project` para coordenar backend, dados e segurança com apoio do `context7` MCP.
  3. Criar exatamente **2 skills coesas e sem sobreposição**: `backend-architecture` (camadas, API Design, modelagem relacional/migrações, integrações, testes server-side, observabilidade) e `application-security` (autenticação, sessões, RBAC/ABAC `deny-by-default`, validação server-side, proteções OWASP e testes negativos), elevando o total para **29 skills**.
  4. Expandir o template `Resource Selection Plan` em `AI_RESOURCE_SELECTION_MATRIX.md` com as 9 categorias full-stack e regra explícita de marcar dependências não instaladas como *"A instalar no projeto alvo após aprovação"*.
- **Alternativas consideradas:** Criar 3 novos agentes (`backend-specialist`, `architecture-specialist`, `security-specialist`) agora (adiado por quebrar a invariante de 5 papéis e fragmentar coordenação) ou criar 5 skills separadas (rejeitado por sobreposição).
- **Gatilho de evolução futura:** Promover um 6º agente `backend-specialist` apenas quando projetos full-stack recorrentes exigirem contexto/permissões segregados de backend, mediante novo ADR e atualização da contagem em `validate-agent-framework.mjs`.

## ADR-A1.1-002 — Precedência Operacional do Registry e Guardrails Automatizados de Consistência

- **Contexto:** Após a Sprint A1, `FRAMEWORK_INDEX.md`, `AGENT_FRAMEWORK.md` e `.agents/roles/MANAGER.md` ainda mantinham referências antigas recomendando `Serena` sem informar que estava desabilitada e `21st.dev` sem condicionar a pre-flight, além de `AI_ARSENAL.md` não possuir aviso de referência histórica V2.2.
- **Decisão:**
  1. Estabelecer regra explícita de **Precedência Operacional** em `FRAMEWORK_INDEX.md`, `AGENT_FRAMEWORK.md` e `AI_CAPABILITY_REGISTRY.md`: em qualquer contradição documental, prevalece o estado real em `AI_CAPABILITY_REGISTRY.md` (Matriz em 4 Dimensões + pre-flight).
  2. Marcar `AI_ARSENAL.md` como referência arquitetural histórica V2.2 sem apagar evidências originais de auditorias anteriores.
  3. Adicionar guardrails automatizados em `scripts/validate-agent-framework.mjs` e `tests/unit/framework-routing.test.mjs` que falham se `FRAMEWORK_INDEX.md` voltar a citar `Serena` ou `21st.dev` sem condicionamento/fallback, se as contagens (`5` papéis, `12` comandos/workflows, `29` skills) divergirem ou se categorias full-stack sumirem da matriz.
- **Impactos e Reversão:** Impede regressão documental futura e garante alinhamento contínuo entre ponto de entrada, Registry, Matrix, agentes, roles, comandos e workflows.
