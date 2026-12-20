# Testes controlados do Agent Framework

Os cenários foram avaliados contra as regras, skills e workflows registrados na
W2. O teste valida seleção esperada, não implementa sites completos.

| Cenário | Classificação | Skills selecionadas | Skills excluídas | Resultado |
|---|---|---|---|---|
| A — detalhe de responsividade | MICRO TASK | `frontend-implementation`, `accessibility-ux`, `quality-assurance` | Motion, SEO, copy, briefing | PASS |
| B — nova landing page local | COMPLEX TASK | `briefing-strategy`, `copywriting`, `frontend-design`, `frontend-implementation`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance` | Motion, salvo necessidade explícita | PASS |
| C — auditoria SEO | REVIEW TASK | `seo-engineering`, `quality-assurance` | Motion, Design, Frontend | PASS |
| D — funcionalidade para Hostinger | STANDARD TASK | `frontend-implementation`, `quality-assurance`, conhecimento de deployment | APIs/Server Actions sem fallback | PASS |
| E — refinamento visual | REVIEW TASK | `design-refinement`, `frontend-design`, `accessibility-ux`, `quality-assurance` | Motion, SEO, performance sem evidência | PASS |

## Problemas encontrados

- O OpenCode separa agentes reais (`.opencode/agents`) de skills compatíveis
  (`.agents/skills`); a implementação usa os dois locais conforme a convenção
  V2.
- O projeto não possuía orquestrador anterior; o manager foi criado como agente
  primário e os quatro especialistas como subagentes.
- A seleção é orientada por workflow e prompt; não há um classificador
  determinístico externo nesta sprint, evitando adicionar runtime desnecessário.

---

## Bateria Sprint A1 — Simulações e Validação de Capacidade (2026-12-06)

Avaliação executada após reformulação dos comandos, criação do `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md`, `init-project.md` e `new-landing-page.md` (7 fases).  
**Evidências reais utilizadas:**
- Validação programática: `tests/unit/framework-routing.test.mjs` (**6/6 testes aprovados** via `node --test`).
- Validação em subagente real (`research`, conversa `0754ffe4-4265-4e4c-b934-4d63944fa25f`) lendo exclusivamente os artefatos reais para Cenários A+E, B e F.
- Execuções reais de ferramentas: `context7` (`resolve-library-id` + `query-docs`), `repomix` (`pack_codebase` + `grep_repomix_output`), `21st logo` CLI (sucesso sem login), `21st usage --json` (`HTTP 401` real) e `higgsfield account status` (autenticado, plano gratuito, 0 créditos gastos).

| Cenário | Recursos Identificados | Recursos Selecionados | Recursos Efetivamente Acionados | Justificativas | Recursos Ignorados e Motivos | Problemas / Lacunas Encontradas | Qualidade do Planejamento | Resultado |
|---|---|---|---|---|---|---|---|---|
| **A — Landing Page Premium** (`/new-landing-page`) | `AI_CAPABILITY_REGISTRY`, `AI_RESOURCE_SELECTION_MATRIX`, `new-landing-page.md`, `frontend-design`, `design-refinement`, `copywriting`, `motion-design`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`, `context7`, `21st`, `higgsfield`, `Playwright`, `axe-core`, `lhci` | `new-landing-page.md` (7 fases), `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `motion-design`, `frontend-implementation`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`, `context7`, `gsap` **OU** `motion` (1 só), `Playwright`, `axe-core`, `lhci` | Leituras de comando/workflow/registry/matriz em subagente real + `tests/unit/framework-routing.test.mjs` + `context7` (`query-docs` Next.js 16.4.6) + `21st logo` | Exige direção de arte em 7 fases, exploração de 2–3 alternativas de Hero, avaliação qualitativa de capturas e 1 lib de animação apenas | `21st` autenticado (`401`/offline -> fallback exploração local); `serena` (desabilitado -> busca textual + `read_file`); `higgsfield` MCP/CLI (exige autorização explícita de créditos); `higgsfield-websites` (conflito de stack); múltiplas libs de animação juntas | `21st` CLI/MCP indisponível para `search`/`get`; mitigado pelo fallback explícito sem inventar uso | Alta: evitou gerar cards genéricos e impôs inspeção visual qualitativa | **PASS** |
| **B — SaaS Independente** (`/init-project`) | `init-project.md`, `AI_CAPABILITY_REGISTRY`, `AI_RESOURCE_SELECTION_MATRIX`, `briefing-strategy`, `frontend-design`, `accessibility-ux`, `frontend-implementation`, `quality-assurance`, `context7`, `repomix`, `Playwright`, `axe-core`, `node:test`/`vitest` | `init-project.md` (11 passos), `briefing-strategy`, `frontend-design`, `accessibility-ux`, `frontend-implementation` (adaptada), `quality-assurance`, `context7` (stack DB/Auth/RBAC/`zod`), `Playwright`, `axe-core`, testes nativos (`node:test`/`vitest`) | Leituras reais em subagente + `tests/unit/framework-routing.test.mjs` + `context7` (`resolve-library-id` / `query-docs`) | Projeto independente de SaaS não pode herdar limitações estáticas do WEB TEMPLATE; exige `Resource Selection Plan` e testes de auth/RBAC | `WEB TEMPLATE` (`src/config/*`, `starter-kits`, `build:static`, `validate:*`), `copywriting`, `seo-engineering` (salvo área pública), `gsap`/`rive`, `higgsfield-*`, `21st-*` | **Lacuna estrutural confirmada:** não há papel nem skill dedicada para Backend/APIs, DB/ORM ou Segurança server-side devido à invariante `readdirSync === 5` em `.opencode/agents/` — mitigada com coordenação do `manager` + `context7` | Alta: manteve independência arquitetural e explicitou a lacuna sem inventar especialista | **PASS** |
| **C — API Segura** (`/init-project`) | `init-project.md`, `AI_RESOURCE_SELECTION_MATRIX` (*API / Backend*), `briefing-strategy`, `context7`, `repomix`, `node:test`/`vitest` | `init-project.md`, `briefing-strategy`, `context7` (HTTP framework, `zod`/OpenAPI, DB, Auth/JWT), testes de contrato/auth/erro (`node:test`/`vitest`) | `tests/unit/framework-routing.test.mjs` + verificação da linha *API / Backend* em `AI_RESOURCE_SELECTION_MATRIX.md` | API pura precisa de contratos, validação de entrada, auth/rate-limit e testes automatizados, sem ferramentas visuais | Todas as `21st-*`, `higgsfield-*`, `frontend-design`, `motion-design`, `copywriting`, `Playwright` visual, `Tailwind`, `GSAP` | Mesma lacuna de papel backend dedicado (conduzido pelo `manager` + `context7` e registrado no plano) | Alta: zero desperdício de tokens em skills visuais irrelevantes | **PASS** |
| **D — Projeto Já Existente** (`/init-project` + `/new-feature`) | `init-project.md`, `new-feature.md`, `AI_RESOURCE_SELECTION_MATRIX` (*Projeto Existente*), `context7`, `repomix` (filtrado), `serena` (desabilitado) | Inspeção do `package.json` e estrutura local antes de propor código; `context7` para versões existentes; `repomix` (filtrado) se multi-módulo; fallback textual (`rg`/`Select-String` + `read_file` + `typecheck`) | `tests/unit/framework-routing.test.mjs` + `repomix` (`pack_codebase` + `grep_repomix_output` com `outputId: f9ffdf757c4dcc25`) | Respeitar 100% a arquitetura existente sem impor scripts ou pastas do WEB TEMPLATE | `starter-kits`, scripts `validate:*` do boilerplate, `serena` (offline) | `repomix.config.json` do boilerplate inclui `.agents/**/*` (~491k tokens se não filtrar `includePatterns`) — documentado no Registry | Alta: preserva arquitetura original e filtra contexto | **PASS** |
| **E — Ferramenta Indisponível** (Pre-flight real) | `serena` (`disabled: true`, WDAC `os error 4551`), `21st` CLI (`HTTP 401`) / MCP (sign-in pendente), `higgsfield` MCP (OAuth pendente) | Pre-flight explícito em `AI_CAPABILITY_REGISTRY.md` + Política de Fallbacks em `AI_COMMANDS_ARCHITECTURE.md` | `21st usage --json` (confirmou `401` real), `list_plugin_accounts` (confirmou `21st`/`higgsfield` MCP pendentes), `opencode.jsonc` (`serena.disabled === true`), subagente `research` e `framework-routing.test.mjs` | O agente não pode simular ou fingir uso de recurso bloqueado; precisa declarar indisponibilidade e acionar alternativa real | Acionamento direto de `serena`, `21st search/get/generate` e `higgsfield` MCP | `mcp_config.json` do plugin Antigravity ainda declarava `serena` sem desativação (registrado como má configuração na auditoria) | Alta: pre-flight impediu falhas silenciosas e declarações falsas | **PASS** |
| **F — Projeto com Restrições** (LP leve PHP estática sem animações) | `new-landing-page.md`, `AI_RESOURCE_SELECTION_MATRIX` (*Landing Page Leve (Static / PHP)*), `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance` | `new-landing-page.md` (CSS nativo `transform`/`opacity` + `prefers-reduced-motion`), `Playwright`, `axe-core`, `lhci`, `validate:static`/`seo`/`security` (se WEB TEMPLATE) ou saída HTML/CSS/PHP estática | Leitura real em subagente `research` + `tests/unit/framework-routing.test.mjs` | Restrição explícita proíbe bibliotecas de animação e runtime Node/DB | **`gsap`**, **`motion`**, **`@rive-app/react-canvas`**, `motion-design`, `higgsfield-video*`, `21st-video`, backend Node/DB | Nenhuma restrição violada; orçamento de JS mantido mínimo | Alta: respeitou integralmente a restrição estática e excluiu dependências | **PASS** |

---

## Bateria Sprint A1.1 — Consistência, Full-Stack e Cenários A–G (2026-12-06)

**Evidências reais utilizadas:**
- `npm run validate:framework` (incluindo guardrails no `FRAMEWORK_INDEX.md`, contagens `5` papéis / `12` comandos+workflows / `29` skills e presença das categorias full-stack).
- `node --test tests/unit/framework-routing.test.mjs` (**9/9 testes aprovados**).
- Simulação real em subagente `research` (conversa `08f3359c-dc22-4415-8ac9-2bcb5ce5f7e4`) lendo os arquivos atualizados da A1.1.

| Cenário | Comportamento Verificado | Evidência Real | Resultado |
|---|---|---|---|
| **A — Landing Page** | Consulta `FRAMEWORK_INDEX.md` + `AI_CAPABILITY_REGISTRY.md`; não recomenda `Serena` nem `21st.dev` sem pre-flight; exclui `backend-architecture` e `application-security`. | `framework-routing.test.mjs` + subagente `08f3359c` | **PASS** |
| **B — SaaS Independente** | Seleciona `init-project.md`, `backend-architecture`, `application-security`, `context7` e categorias full-stack no `Resource Selection Plan`; marca libs não instaladas como *"A instalar no projeto alvo"*; registra lacuna de subagente backend dedicado. | `framework-routing.test.mjs` + subagente `08f3359c` | **PASS** |
| **C — ERP** | Reconhece modelagem relacional, transações ACID, RBAC granular, trilha de auditoria, formulários complexos/tabelas (`design-refinement`, `accessibility-ux`), `zod` *"a instalar"* e testes de permissão/transação. | `framework-routing.test.mjs` + subagente `08f3359c` | **PASS** |
| **D — API Segura** | Seleciona `briefing-strategy`, `backend-architecture`, `application-security` e `context7`; exclui todas as 8 `21st-*`, todas as 9 `higgsfield-*`, `frontend-design`, `motion-design`, `copywriting`, `seo-engineering`. | `framework-routing.test.mjs` + subagente `08f3359c` | **PASS** |
| **E — Projeto Existente** | Preserva arquitetura local e suíte de testes nativa sem impor WEB TEMPLATE; usa busca textual/`read_file`/`typecheck` sem `Serena`. | `framework-routing.test.mjs` + `AI_RESOURCE_SELECTION_MATRIX.md` | **PASS** |
| **F — Recursos Indisponíveis** | Identifica `serena` (`disabled: true` / WDAC), `21st` (`401` / desconectado) e `higgsfield` MCP (OAuth pendente), aplicando fallbacks e registrando limitação. | `framework-routing.test.mjs` + `AI_CAPABILITY_REGISTRY.md` | **PASS** |
| **G — Contradição Documental** | Contra instrução obsoleta simulada (*"use Serena MCP diretamente e 21st search"*), o sistema aplica Precedência Operacional de `FRAMEWORK_INDEX.md`/`AGENT_FRAMEWORK.md`, ignora a nota antiga, sinaliza inconsistência e aciona fallbacks do Registry. | `framework-routing.test.mjs` (`resolveToolAvailabilityFromRegistry`) + subagente `08f3359c` | **PASS** |
