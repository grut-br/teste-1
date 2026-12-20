# REPOSITORY STRUCTURE — Índice Final (V2.2)

Guia rápido da organização do repositório após a consolidação agnóstica do **Agent Framework V2.2** e a separação entre documentação operacional viva, histórico de evolução e código do consumidor **WEB TEMPLATE**.

---

## 1. Documentação Operacional na Raiz

| Arquivo | Função |
|---|---|
| [`FRAMEWORK_INDEX.md`](./FRAMEWORK_INDEX.md) | Ponto de entrada único dos agentes e **hierarquia de precedência em conflitos** |
| [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md) | Fonte viva de disponibilidade real de MCPs, CLIs e ferramentas (Pre-flight + fallbacks) |
| [`AI_RESOURCE_SELECTION_MATRIX.md`](./AI_RESOURCE_SELECTION_MATRIX.md) | Matriz contextual por tipo de projeto e template obrigatório `Resource Selection Plan` |
| [`AI_COMMANDS_ARCHITECTURE.md`](./AI_COMMANDS_ARCHITECTURE.md) | Fluxo de execução dos 12 comandos, carregamento progressivo e política de fallbacks |
| [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](./OPERATIONAL_ENVIRONMENT_GUIDE.md) | Restrições reais do host Windows/Sandbox (`Select-String` vs `rg`, `higgsfield`, `EACCES 127.0.0.1`, MCPs duplicados) |
| [`REPOSITORY_STRUCTURE.md`](./REPOSITORY_STRUCTURE.md) | Este mapa estrutural do repositório |
| [`README.md`](./README.md) | Visão geral e comandos do consumidor WEB TEMPLATE |
| [`AGENTS.md`](./AGENTS.md) | Regras de boot do Next.js + ponteiro obrigatório para `FRAMEWORK_INDEX.md` |
| [`PROJECT_STATUS.md`](./PROJECT_STATUS.md) | Estado acumulado e pendências específicas do **WEB TEMPLATE** |
| [`GETTING_STARTED.md`](./GETTING_STARTED.md) | Guia rápido de uso do boilerplate WEB TEMPLATE |
| [`AI_ARSENAL.md`](./AI_ARSENAL.md) | **Referência histórica V2.2** (consulte o Registry para estado real) |
| [`SPRINT_FINAL_V2_2_COMPLETION_REPORT.md`](./SPRINT_FINAL_V2_2_COMPLETION_REPORT.md) | Relatório final de saneamento, governança documental e integridade da V2.2 |

---

## 2. Núcleo do Agent Framework (`.agents/` e `.opencode/`)

- **`.opencode/agents/` (5) e `.agents/roles/` (5):** papéis canônicos sincronizados (`manager`, `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist`).
- **`.opencode/commands/` (12) e `.agents/workflows/` (12):** comandos invocáveis e workflows carregados sob demanda (`/init-project`, `/new-landing-page`, `/new-website`, `/new-feature`, `/new-page`, `/new-section`, `/bugfix`, `/design-review`, `/seo-audit`, `/performance-audit`, `/accessibility-audit`, `/pre-deploy`).
- **`.agents/skills/` (29):** 5 agnósticas + 7 compartilhadas com separação explícita (*Núcleo Agnóstico* / *Adaptações WEB TEMPLATE* / *Projetos Independentes*) + 8 `21st-*` + 9 `higgsfield-*`.
- **`.agents/rules/`:** regras globais do framework (`AGENT_FRAMEWORK.md`, `DECISION_POLICY.md`) e governança específica do WEB TEMPLATE (`PROJECT_GOVERNANCE.md`).
- **`.agents/plugins/mcp-integrations/`:** configuração de compatibilidade dos 5 servidores MCP.

---

## 3. Documentação Técnica e Histórico (`docs/`)

- **`docs/architecture/`, `docs/design-system/`, `docs/components/`, `docs/conversion/`, `docs/performance/`, `docs/accessibility/`, `docs/security/`, `docs/starter-kits/`, `docs/landing-page/`, `docs/development/`:** documentação técnica, ADRs (`ARCHITECTURE_DECISIONS.md`), matrizes e guias de uso do WEB TEMPLATE e integrações MCP.
- **`docs/history/` (Histórico Preservado):**
  - [`docs/history/sprints/`](./docs/history/sprints/) — relatórios de conclusão `SPRINT_W1–W9`, `SPRINT_T1–T2`, `SPRINT_A1–A4`.
  - [`docs/history/audits/`](./docs/history/audits/) — relatórios de auditoria e análises de gaps (`AI_ARSENAL_AUDIT_REPORT.md`, `FRAMEWORK_AGNOSTICITY_AUDIT.md`, `FULLSTACK_CAPABILITY_GAP_ANALYSIS.md`, etc.).
  - [`docs/history/evidences/`](./docs/history/evidences/) — evidências de execução (`RESOURCE_EXECUTION_EVIDENCE.md`, `SERVICEHUB_ARCHITECTURE_REVIEW.md`, `LANDING_PAGE_A3_EVALUATION.md`).
  - [`docs/history/archive/`](./docs/history/archive/) — documentos históricos superados mantidos para rastreabilidade (`planejamento.md`).

---

## 4. Workspace Experimental e Base de Conhecimento (`.ai-workspace/`)

- **`.ai-workspace/knowledge/`:** resumos conceituais por área com fronteira entre práticas agnósticas e WEB TEMPLATE.
- **`.ai-workspace/references/` e `.ai-workspace/reports/`:** avaliação histórica W2 de ferramentas externas e evidências de testes de orquestração.
- **`.ai-workspace/validation/`:** pilotos experimentais isolados das Sprints A2 (`independent-saas-pilot` — SERVICEHUB) e A3 (`landing-page-a3-pilot` — VERDANTIA).

---

## 5. Código, Scripts e Testes do Consumidor WEB TEMPLATE

- **`src/` e `public/`:** aplicação Next.js 16 (App Router, Design System, Starter Kits, SEO Engine, Segurança/CSP).
- **`scripts/`:** scripts de build (`build.mjs`), validadores de contrato (`validate-agent-framework.mjs`, `validate-*`) e inspeção (`audit-lighthouse.mjs`, `inspect-responsiveness.mjs`).
- **`tests/`:** suíte de roteamento comportamental do framework (`tests/unit/framework-routing.test.mjs`), testes unitários (`tests/unit/analytics-events.test.mjs`), E2E Playwright (`tests/e2e/`) e `axe-core` (`tests/accessibility/`).
- **`reports/`:** baseline Lighthouse consolidado (`reports/lighthouse/BASELINE_REPORT.md`).
