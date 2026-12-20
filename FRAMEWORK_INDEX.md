# FRAMEWORK INDEX — Ponto de Entrada do Agente (`v2.2.0` — Estável / Congelado)

> **Versão:** `v2.2.0` *(pronta para congelamento — ver [`CHANGELOG.md`](./CHANGELOG.md) e [`SPRINT_V2_2_FINAL_03_FINAL_AUDIT_REPORT.md`](./SPRINT_V2_2_FINAL_03_FINAL_AUDIT_REPORT.md))*  
> **Princípio Central:** **Framework First, Skills Second.**  
> Carregue apenas o contexto estritamente necessário para a tarefa atual. Não leia todo o repositório nem acione múltiplos MCPs ou skills sem justificativa direta.  
> **Precedência Operacional (em caso de conflito):** 1º [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md) + pre-flight real + [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](./OPERATIONAL_ENVIRONMENT_GUIDE.md) → 2º [`AI_RESOURCE_SELECTION_MATRIX.md`](./AI_RESOURCE_SELECTION_MATRIX.md) → 3º [`.agents/rules/AGENT_FRAMEWORK.md`](./.agents/rules/AGENT_FRAMEWORK.md) → 4º Workflows/Skills sob demanda → 5º Referências históricas ([`AI_ARSENAL.md`](./AI_ARSENAL.md), etc.).

---

## 1. Mapa de Navegação Rápida (Single Source of Truth)

Antes de delegar ou implementar, consulte apenas o documento correspondente à necessidade:

- **Catálogo Operacional e Pre-flight do Arsenal (fonte viva):** [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md)
- **Guia Ambiental Windows/Sandbox e MCPs Duplicados:** [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](./OPERATIONAL_ENVIRONMENT_GUIDE.md)
- **Índice da Estrutura do Repositório:** [`REPOSITORY_STRUCTURE.md`](./REPOSITORY_STRUCTURE.md)
- **Matriz Contextual de Seleção e Resource Selection Plan:** [`AI_RESOURCE_SELECTION_MATRIX.md`](./AI_RESOURCE_SELECTION_MATRIX.md)
- **Arquitetura de Comandos e Carregamento Progressivo:** [`AI_COMMANDS_ARCHITECTURE.md`](./AI_COMMANDS_ARCHITECTURE.md)
- **Análise de Capacidades Full-Stack:** [`FULLSTACK_CAPABILITY_GAP_ANALYSIS.md`](./docs/history/audits/FULLSTACK_CAPABILITY_GAP_ANALYSIS.md)
- **Estado Atual do Projeto (somente WEB TEMPLATE):** [`PROJECT_STATUS.md`](./PROJECT_STATUS.md)
- **Visão Arquitetural V2.2 (referência histórica):** [`AI_ARSENAL.md`](./AI_ARSENAL.md)
- **Auditoria do Arsenal (A1 / A1.1):** [`AI_ARSENAL_AUDIT_REPORT.md`](./docs/history/audits/AI_ARSENAL_AUDIT_REPORT.md) e [`SPRINT_A1_1_AUDIT_REPORT.md`](./docs/history/audits/SPRINT_A1_1_AUDIT_REPORT.md)
- **Guia Técnico de Integrações MCP:** [`docs/development/MCP_INTEGRATIONS.md`](./docs/development/MCP_INTEGRATIONS.md)
- **Decisões Arquiteturais (ADRs):** [`docs/architecture/ARCHITECTURE_DECISIONS.md`](./docs/architecture/ARCHITECTURE_DECISIONS.md)
- **Governança e Regras Globais:** [`.agents/rules/PROJECT_GOVERNANCE.md`](./.agents/rules/PROJECT_GOVERNANCE.md) e [`.agents/rules/AGENT_FRAMEWORK.md`](./.agents/rules/AGENT_FRAMEWORK.md)
- **Política de Decisões:** [`.agents/rules/DECISION_POLICY.md`](./.agents/rules/DECISION_POLICY.md)

---

## 2. Protocolo de Carregamento Seletivo de Contexto

| Classificação | Escopo | Contexto a Carregar (Fast Track vs Completo) | Ferramentas de Contexto (conforme Registry) |
|---|---|---|---|
| **MICRO TASK (Fast Track)** | Ajuste pontual de copy, token, estilo ou bug isolado em 1–2 arquivos. | Ler apenas o arquivo-alvo + regra aplicável. **Não carregar workflows completos nem Repomix.** | Leitura direta (`read_file`) e busca textual (`Select-String`; `rg` só se no PATH). `Context7` apenas se houver dúvida específica de API. |
| **STANDARD TASK** | Nova seção, página, componente ou feature localizada. | Detectar contexto (`PROJECT_STATUS.md` se WEB TEMPLATE; arquitetura local se externo) + 1 workflow + 1–3 skills em `.agents/skills/`. | **`Context7`** (se dúvida de API/versão) + fallback nativo de código (`Select-String`/`read_file`/verificação de tipos, pois **`Serena` está desabilitada**). **`21st.dev`** apenas se aprovado em pre-flight. |
| **COMPLEX TASK** | Novo projeto independente, landing page, site completo ou refatoração multi-módulo. | `AI_CAPABILITY_REGISTRY.md` + `AI_RESOURCE_SELECTION_MATRIX.md` (`Resource Selection Plan`) + workflow correspondente + skills selecionadas. | **`Context7`** + **`Repomix`** (filtrado sob decisão do `manager` em análises multi-pasta) + fallback nativo sem `Serena`. |
| **REVIEW / QA TASK** | Auditoria visual, SEO, acessibilidade, performance ou pré-deploy. | Workflow de auditoria correspondente + critérios de aceite + `Resource Usage Log`. | **Playwright CLI** (`320`, `390`/`375`, `768`, `1024`, `1440px`), **axe-core**, **Lighthouse CI** e validadores nativos aplicáveis (observando protocolo de loopback `EACCES`). |

---

## 3. Os Cinco Agentes Canônicos e Suas Fronteiras

1. **`manager` (Primário):** Detecta contexto (WEB TEMPLATE vs projeto independente/existente), executa pre-flight no `AI_CAPABILITY_REGISTRY.md`, monta o `Resource Selection Plan` (`AI_RESOURCE_SELECTION_MATRIX.md`), aciona Fast Track em microtarefas, coordena arquitetura backend/dados/segurança com `backend-architecture`, `application-security` e `Context7` em projetos full-stack (registrando a lacuna de subagente backend dedicado) e consolida o `Resource Usage Log`.
2. **`frontend-specialist`:** Implementa UI respeitando a arquitetura local (Server Components e Static Export/Runtime no WEB TEMPLATE, ou stack local em projetos externos). Usa **`Context7`** (docs na versão real), `Select-String`/`read_file`/`tsc` enquanto `Serena` estiver desabilitada, **`21st.dev`** somente se autenticado no pre-flight (fallback: composição local), e animação seletiva (`CSS`, `GSAP`, `Motion` ou `Rive`).
3. **`design-specialist` (Visual / Creative Agent):** Conduz pesquisa visual, direção de arte, exploração de alternativas de Hero e avaliação qualitativa de capturas (`320`–`1440px`). Usa `21st.dev` apenas se autenticado no pre-flight (fallback: exploração estrutural local), **`Context7`** para libs visuais e **Higgsfield** (MCP atualmente desconectado; CLI bloqueada no sandbox e autenticada apenas fora do sandbox) **somente mediante autorização explícita do usuário** por consumir créditos.
4. **`seo-specialist`:** Audita e implementa SEO técnico, semântico e local respeitando a camada SEO do projeto, usa **`Context7`** para especificações oficiais, `Select-String`/`read_file` enquanto `Serena` estiver desabilitada e valida com auditoria compatível (`Lighthouse CI` e `validate:seo` quando no WEB TEMPLATE).
5. **`qa-specialist` (Somente Leitura em Auditorias):** Executa **Playwright CLI** (`320`, `390`/`375`, `768`, `1024`, `1440px`), **axe-core** e **Lighthouse CI** (separando JS por rota de chunks totais e lab de campo, observando protocolo `EACCES 127.0.0.1`), investiga falhas com `Context7`, `Select-String`/`read_file` e traces/LHRs (sem `Serena` enquanto desabilitada) e exige evidências reais antes de aprovar.

---

## 4. Workflows Disponíveis (12 — Carregados Sob Demanda)

Os arquivos em `.agents/workflows/` **não** são injetados globalmente em todas as sessões; leia apenas o workflow acionado pelo respectivo comando em `.opencode/commands/`:

- [`init-project.md`](./.agents/workflows/init-project.md) — Inicialização de qualquer projeto (independente do WEB TEMPLATE ou baseado nele).
- [`new-website.md`](./.agents/workflows/new-website.md) — Site institucional ou comercial completo.
- [`new-landing-page.md`](./.agents/workflows/new-landing-page.md) — Landing page orientada à conversão (7 fases de direção de arte e inspeção visual).
- [`new-page.md`](./.agents/workflows/new-page.md) — Nova rota em projeto existente.
- [`new-section.md`](./.agents/workflows/new-section.md) — Nova seção reutilizável ou específica.
- [`new-feature.md`](./.agents/workflows/new-feature.md) — Nova funcionalidade ou integração preservando a arquitetura alvo.
- [`design-review.md`](./.agents/workflows/design-review.md) — Crítica e refinamento visual (`review`).
- [`seo-audit.md`](./.agents/workflows/seo-audit.md) — Auditoria técnica, semântica e local de SEO.
- [`performance-audit.md`](./.agents/workflows/performance-audit.md) — Auditoria de orçamento, bundle por rota e Lighthouse.
- [`accessibility-audit.md`](./.agents/workflows/accessibility-audit.md) — Auditoria WCAG 2.2 AA com axe-core + Playwright e checklist manual.
- [`bugfix.md`](./.agents/workflows/bugfix.md) — Diagnóstico, correção mínima e teste de regressão.
- [`pre-deploy.md`](./.agents/workflows/pre-deploy.md) — Certificação final antes de publicação.
