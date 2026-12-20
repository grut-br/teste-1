# Changelog — AI Development Framework

Todas as mudanças notáveis do **AI Development Framework** são documentadas neste arquivo.  
*(O histórico detalhado do consumidor `WEB TEMPLATE` W0–W9, T1–T2 permanece em `docs/history/sprints/`.)*

## [2.2.0] — 2026-12-19 *(Estável / Pronto para congelamento)*

### Destaques da Versão
- **Arquitetura agnóstica e contextual:** separação formal entre *Núcleo Agnóstico*, *Adaptações WEB TEMPLATE* e *Projetos Independentes* em todas as skills compartilhadas, workflows, comandos e papéis — sem impor Next.js, React, Node.js ou `Static Export` a projetos externos.
- **Cinco agentes canônicos:** `manager`, `frontend-specialist`, `design-specialist`, `seo-specialist` e `qa-specialist` (somente leitura em auditorias com `edit: deny`), sincronizados entre `opencode.jsonc`, `.opencode/agents/*.md` e `.agents/roles/*.md`.
- **29 skills catalogadas:** `10` skills base + `2` full-stack (`backend-architecture`, `application-security`) + `8` `21st-*` + `9` `higgsfield-*`.
- **12 pares de comandos e workflows:** incluindo `/init-project` (inspeção de workspace antes de selecionar skills) e `/new-landing-page` (7 fases com direção de arte e inspeção visual condicional de SVGs/diagramas).
- **Descoberta operacional e seleção de recursos:** introduzidos `AI_CAPABILITY_REGISTRY.md` (matriz de estado em 4 dimensões, pre-flight real e `Resource Usage Log`), `AI_RESOURCE_SELECTION_MATRIX.md` (`Resource Selection Plan`) e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (restrições Windows/sandbox e MCPs duplicados).
- **Carregamento progressivo de contexto:** workflows fora de `instructions` globais; `references/` pesadas carregadas apenas sob demanda; *Fast Track* para `MICRO TASK`.

### Segurança e Governança (Sprints A5 / FINAL-02)
- **Isolamento real de `PROJECT_GOVERNANCE.md`:** removido glob `".agents/rules/*.md"` de `opencode.jsonc` (agora lista apenas `AGENT_FRAMEWORK.md` e `DECISION_POLICY.md`); `PROJECT_GOVERNANCE.md` vinculada apenas em `AGENTS.md` (consumidor WEB TEMPLATE).
- **Endurecimento do `repomix.config.json`:** mantido `enableSecurityCheck: true`; adicionadas exclusões para segredos em subdiretórios (`**/.env`, `**/.env.*`, `!**/.env.example`, `**/*.jks`, `**/*.keystore`, `**/id_rsa*`, `**/id_ed25519*`, `**/*.kdbx`, `**/credentials*.json`, `**/service-account*.json`, `**/.npmrc`, `**/*.sqlite*`, `**/*.db`, `**/*.bak`) e `.agents/skills/higgsfield-*/references/**`.
- **Governança de skills externas (`17`):** seção `4.4` em `AI_CAPABILITY_REGISTRY.md` estabelecendo precedência do framework, proibição de execução automática de `curl ... | sh`/`bash` (presente em `7/9` `higgsfield-*`) e autorização explícita para operações pagas ou que consumam créditos.
- **Alinhamento de MCPs:** `serena` marcada como `"disabled": true` tanto em `opencode.jsonc` quanto em `.agents/plugins/mcp-integrations/mcp_config.json`.
- **Lockfile de skills (`skills-lock.json`):** preservados os `9` registros `higgsfield-*` e adicionados hashes SHA-256 locais dos `SKILL.md` das `8` skills `21st-*` (com `hashMethod: "sha256-skill-md"` e `verifiedAt: "2026-12-19"`).

### Testes, Validação Prática e Documentação
- **38 testes automatizados em `tests/unit/framework-routing.test.mjs`** (`5` suítes cobrindo A1/A1.1, A2.1, A3.1, A4 cenários A–I + regressões globais 1–5 e A5 `A5-1`..`A5-4`).
- **Validação prática em projetos independentes:**
  - `SERVICEHUB` (Sprint A2 — SaaS multi-tenant independente em `.ai-workspace/validation/independent-saas-pilot/`).
  - `VERDANTIA` (Sprint A3 — landing page estática isolada em `.ai-workspace/validation/landing-page-a3-pilot/`).
  - Recriação `fabricadelowticket.com/aulao/` (`FINAL` / `FINAL-01` — landing page HTML/CSS/JS isolada em `.ai-workspace/validation/landing-page-v2-test/`, fontes locais `Anton`/`Montserrat` `.woff2`, `0` erros console, `0` violações `axe-core` nos `6` viewports, Lighthouse Desktop `98/100/100/63` com `noindex` intencional).
- **Organização e auditoria documental:** 32 documentos históricos organizados em `docs/history/{sprints,audits,evidences,archive}/`, `95/95` links internos ativos válidos, correção de data em `SPRINT_V2_2_FINAL_02_A5_VERIFICATION_REPORT.md` e relatório de release readiness `SPRINT_V2_2_FINAL_03_FINAL_AUDIT_REPORT.md`.
