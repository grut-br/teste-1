# SPRINT A1.1 AUDIT REPORT — Consistência Documental e Prontidão Full-Stack

**Data:** 2026-12-06  
**Escopo:** Auditoria de consistência entre `FRAMEWORK_INDEX.md`, `.agents/rules/`, `.agents/roles/`, `.opencode/agents/`, `.opencode/commands/`, `.agents/workflows/`, `opencode.jsonc`, `AI_ARSENAL.md`, `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md`, `AI_COMMANDS_ARCHITECTURE.md` e `PROJECT_STATUS.md`.

---

## 1. Contradições e Inconsistências Encontradas

| Arquivo | Linha(s) | Inconsistência Identificada | Correção Aplicada na Sprint A1.1 |
|---|---|---|---|
| `FRAMEWORK_INDEX.md` | 30–31, 38–42 | Recomendava `Serena` como ferramenta operacional em `STANDARD`/`COMPLEX` e nos papéis `frontend-specialist`, `seo-specialist` e `qa-specialist`, contradizendo `"disabled": true` e bloqueio WDAC (`os error 4551`). | Removida recomendação operacional; marcado `Serena` como desabilitada neste host com fallback nativo obrigatório (`Select-String`/`rg` + `read_file` + `tsc`). |
| `FRAMEWORK_INDEX.md` | 30, 39, 40 | Citava `21st.dev` sem condicionar ao resultado do pre-flight (`HTTP 401` no CLI e MCP aguardando sign-in). | Condicionado explicitamente `21st.dev` ao pre-flight do `AI_CAPABILITY_REGISTRY.md` com fallback local. |
| `FRAMEWORK_INDEX.md` | 40 | Citava apenas `Higgsfield MCP` sem distinguir MCP offline vs CLI autenticado em plano gratuito. | Distinguido `Higgsfield` (MCP desconectado; CLI autenticado sob autorização explícita de créditos). |
| `FRAMEWORK_INDEX.md` | 32 | Citava apenas `1440px, 768px, 375px, 320px` (omitindo `390px` e `1024px` adotados na T2/A1). | Sincronizado para `320px, 390px/375px, 768px, 1024px, 1440px`. |
| `FRAMEWORK_INDEX.md` | 1–61 | Não possuía regra de precedência operacional em caso de conflito documental nem cobria skills full-stack no `manager`. | Adicionada regra de **Precedência Operacional** apontando `AI_CAPABILITY_REGISTRY.md` como fonte oficial viva e adicionada cobertura de `backend-architecture`/`application-security` no `manager`. |
| `.agents/rules/AGENT_FRAMEWORK.md` | 5–6 | Numeração duplicada (`3.` repetido em duas regras consecutivas). | Corrigida sequência numérica (`1` a `12`). |
| `.agents/rules/AGENT_FRAMEWORK.md` | 7–13 | Regra 5 restringia genericamente a Server Components/Static Export sem distinguir projetos independentes; Regra 7 instruía `Serena MCP` sem informar estado desabilitado/fallback; Regra 11 não distinguia MCP offline vs CLI autenticado. | Explicitado que Server Components/Static Export aplicam-se ao WEB TEMPLATE, `Serena` está desabilitada com fallback nativo, `21st.dev` depende de pre-flight e `Higgsfield` distingue MCP offline de CLI autenticado com créditos. |
| `.agents/roles/MANAGER.md` | 9–13 | Ainda instruía uso direto de `Serena`, `21st.dev` e `Higgsfield MCP` na delegação sem pre-flight/fallback e sem skills full-stack. | Sincronizado integralmente com `.opencode/agents/manager.md` e `AI_CAPABILITY_REGISTRY.md`. |
| `.agents/roles/DESIGN_SPECIALIST.md` | 12 | Citava apenas `Higgsfield MCP` sem registrar que o conector MCP está offline e o fallback via CLI exige autorização de créditos. | Sincronizado com `.opencode/agents/design-specialist.md` (distinção MCP offline vs CLI + aprovação de créditos). |
| `AI_ARSENAL.md` | 1–17 | Não se identificava como documento arquitetural V2.2 conceitual/histórico frente ao estado vivo do `AI_CAPABILITY_REGISTRY.md`. | Adicionado banner explícito apontando `AI_CAPABILITY_REGISTRY.md` como fonte oficial de disponibilidade real. |
| `AI_CAPABILITY_REGISTRY.md` | 28–126 | Faltava matriz consolidada em 4 dimensões (*Instalada*, *Conectada*, *Autenticada*, *Utilizável*) e regra formal de resolução de contradições documentais. | Adicionada **Matriz de Estado em 4 Dimensões**, regra formal de resolução de contradições (testada no Cenário G) e as 2 skills full-stack (`backend-architecture`, `application-security`). |

---

## 2. Sincronização de Contagens Oficiais

| Elemento | Contagem Anterior (A1) | Contagem Atual (A1.1) | Onde Verificado |
|---|---|---|---|
| Agentes OpenCode (`.opencode/agents/`) | 5 | **5** (invariante preservada) | `manager`, `design-specialist`, `frontend-specialist`, `seo-specialist`, `qa-specialist` |
| Espelhos de Papéis (`.agents/roles/`) | 5 | **5** | `MANAGER.md`, `DESIGN_SPECIALIST.md`, `FRONTEND_SPECIALIST.md`, `SEO_SPECIALIST.md`, `QA_SPECIALIST.md` |
| Agentes em `opencode.jsonc` | 5 | **5** | `agents.*` |
| Comandos invocáveis (`.opencode/commands/`) | 12 | **12** | `init-project` + 11 comandos existentes |
| Workflows sob demanda (`.agents/workflows/`) | 12 | **12** | 1:1 com `.opencode/commands/` |
| Skills em `.agents/skills/` | 27 | **29** | 10 núcleo + **2 full-stack (`backend-architecture`, `application-security`)** + 8 `21st-*` + 9 `higgsfield-*` |
| Servidores MCP configurados (`opencode.jsonc`) | 5 | **5** | `context7` (operacional), `repomix` (operacional), `21st` (desconectado/401), `higgsfield` (MCP offline / CLI ok), `serena` (desabilitado/WDAC) |

---

## 3. Separação: Documentos Operacionais Vivos vs Documentos Históricos

- **Operacionais vivos (fonte única de verdade atual):** `FRAMEWORK_INDEX.md`, `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md`, `AI_COMMANDS_ARCHITECTURE.md`, `.agents/rules/*.md`, `.opencode/agents/*.md`, `.opencode/commands/*.md`, `.agents/workflows/*.md`, `.agents/skills/*/SKILL.md`, `opencode.jsonc` e `PROJECT_STATUS.md`.
- **Históricos / Evidência de sprints (preservados sem reescrever evidências originais):** `AI_ARSENAL.md` (referência arquitetural V2.2 com banner apontando para o Registry), `AI_ARSENAL_AUDIT_REPORT.md` (auditoria inicial A1), `FRAMEWORK_V2_2_*.md`, `SPRINT_W*_COMPLETION_REPORT.md`, `SPRINT_T*_COMPLETION_REPORT.md` e `SPRINT_A1_COMPLETION_REPORT.md`.
