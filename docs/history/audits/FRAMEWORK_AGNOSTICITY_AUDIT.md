# FRAMEWORK AGNOSTICITY AUDIT — Auditoria Global do Agent Framework V2.2

**Escopo:** Auditoria integral e exclusiva da arquitetura do Agent Framework V2.2 (5 agentes, 29 skills, 12 comandos/workflows, Knowledge Layer, regras globais e documentação operacional), sem criar projetos ou aplicações demonstrativas.  
**Data:** 2026-12-07

---

## 1. Hierarquia de Precedência Estabelecida

Registrada explicitamente em [`FRAMEWORK_INDEX.md`](../../../FRAMEWORK_INDEX.md):
1. **1º:** [`AI_CAPABILITY_REGISTRY.md`](../../../AI_CAPABILITY_REGISTRY.md) + pre-flight empírico + [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../../OPERATIONAL_ENVIRONMENT_GUIDE.md)
2. **2º:** [`AI_RESOURCE_SELECTION_MATRIX.md`](../../../AI_RESOURCE_SELECTION_MATRIX.md)
3. **3º:** [`.agents/rules/AGENT_FRAMEWORK.md`](../../../.agents/rules/AGENT_FRAMEWORK.md)
4. **4º:** Workflows e Skills carregados sob demanda (por contexto detectado)
5. **5º:** Referências históricas (ex.: [`AI_ARSENAL.md`](../../../AI_ARSENAL.md), [`.ai-workspace/references/EXTERNAL_TOOLS_EVALUATION.md`](../../../.ai-workspace/references/EXTERNAL_TOOLS_EVALUATION.md)) e governança específica de consumidor ([`.agents/rules/PROJECT_GOVERNANCE.md`](../../../.agents/rules/PROJECT_GOVERNANCE.md), restrita ao WEB TEMPLATE).

---

## 2. Inventário Auditado e Classificação (Categorias A, B, C e D)

Legenda de classificação:
- **A — Agnóstico:** reutilizável em qualquer stack/projeto sem dependências de boilerplate.
- **B — Especializado e contextual:** ferramenta/skill/workflow especializado, acionado somente quando o contexto justificar.
- **C — Adaptação WEB TEMPLATE:** convenções/scripts específicos do boilerplate, isolados e condicionados.
- **D — Acoplamento indevido:** stack/scripts/caminhos tratados como universais, ferramentas offline recomendadas como ativas ou referências quebradas (todas as ocorrências críticas foram corrigidas na Sprint A4).

### 2.1 Regras Globais e Documentação Raiz

| Artefato | Tamanho (pré-A4) | Classificação Pré-A4 | Classificação Pós-A4 | Observação |
|---|---|---|---|---|
| `.agents/rules/AGENT_FRAMEWORK.md` | 3.286 B / 18 L | **A** *(c/ desvios menores em `rg`/Higgsfield)* | **A** | Alinhado a `Select-String`, 3 estados do Higgsfield e protocolo `EACCES 127.0.0.1` |
| `.agents/rules/PROJECT_GOVERNANCE.md` | 1.340 B / 29 L | **D (Crítica no boot)** | **C (Delimitação explícita ao WEB TEMPLATE)** | Auto-carregada em 100% das sessões; agora explicitamente restrita ao WEB TEMPLATE |
| `.agents/rules/DECISION_POLICY.md` | 470 B / 9 L | **A** | **A** | Coerente com `AGENT_FRAMEWORK.md` |
| `FRAMEWORK_INDEX.md` | 7.486 B / 63 L | **A** *(faltava `OPERATIONAL_ENVIRONMENT_GUIDE.md` e nota sandbox)* | **A** | Incluiu Guia Ambiental, hierarquia de precedência em 5 níveis e correção `rg`/`Higgsfield` |
| `AI_CAPABILITY_REGISTRY.md` | 20.193 B / 159 L | **A** | **A** | Fonte operacional viva e matriz 4 dimensões |
| `AI_RESOURCE_SELECTION_MATRIX.md` | 11.695 B / 71 L | **A** | **A** | Princípio agnóstico e seleção por capacidade |
| `AI_COMMANDS_ARCHITECTURE.md` | 6.379 B / 69 L | **A** *(desvio menor em `rg`/Higgsfield/loopback)* | **A** | Fallbacks sincronizados |
| `AI_ARSENAL.md` | 8.629 B / 68 L | **D (contagem 27 skills / 4 viewports)** | **B (Referência Histórica atualizada)** | Banner corrigido indicando 29 skills atuais e precedência do Registry |
| `docs/development/MCP_INTEGRATIONS.md` | 16.301 B / 240 L | **D (fluxo WEB TEMPLATE e estado desatualizado)** | **B + C (contextualizado)** | Título corrigido para 5 MCPs, 3 estados Higgsfield e fluxo WEB TEMPLATE marcado como específico |

### 2.2 Os 5 Agentes Canônicos (`.opencode/agents/*.md`, `.agents/roles/*.md`, `opencode.jsonc`)

| Agente | Classificação Pré-A4 | Classificação Pós-A4 | Principais Achados Corrigidos |
|---|---|---|---|
| `manager` | **A** *(com desvios menores em `MANAGER.md`)* | **A** | Adicionado `OPERATIONAL_ENVIRONMENT_GUIDE.md`, `Select-String` prioritário e 3 estados Higgsfield |
| `frontend-specialist` | **D** em `FRONTEND_SPECIALIST.md` (`React/Next.js/Server Components` fixo) + `Serena` em `frontend-specialist.md` | **A + C (contextual)** | Removido acoplamento fixo a Next.js no role mirror e removida recomendação à `Serena` |
| `design-specialist` | **B** *(faltava nota sandbox em `Higgsfield` CLI)* | **B** | Documentados os 3 estados do Higgsfield e checagem condicional de SVGs/diagramas |
| `seo-specialist` | **D** em `SEO_SPECIALIST.md` (`Next.js Metadata API` e `validate:seo` fixos) + `Serena` | **A + C (contextual)** | Desacoplado para qualquer stack SEO e removida recomendação à `Serena` |
| `qa-specialist` | **D** em `QA_SPECIALIST.md` e `qa-specialist.md` (4 viewports em `QA_SPECIALIST.md`, `.lighthouseci/`, `npm run test:e2e` obrigatório) | **A + C (contextual)** | Padronizados 5 viewports (`320`–`1440px`), suíte nativa para externos/APIs, `edit: deny` em `qa-specialist.md` e protocolo `EACCES 127.0.0.1` |

### 2.3 As 29 Skills (`.agents/skills/*/SKILL.md` + `references/`)

- **Totais do diretório `.agents/skills/`:** `154` arquivos (`1.414.209 bytes` / ~`1,41 MB`), dos quais `29 SKILL.md` somam `172.162 bytes` (`2.792 linhas`; `15.550 bytes` apenas nos frontmatters), `references/` soma `88` arquivos (`861.908 bytes` / `16.708 linhas` em 6 skills Higgsfield) e arquivos auxiliares somam `37` arquivos (`380.139 bytes`).
- **Categoria A — Agnósticas (5):** `briefing-strategy` (`11 L / 451 B`), `copywriting` (`11 L / 504 B`), `design-refinement` (`9 L / 409 B`), `backend-architecture` (`55 L / 3.254 B`), `application-security` (`38 L / 2.175 B`).
- **Categoria C — Núcleo Agnóstico + Adaptações WEB TEMPLATE + Projetos Independentes (7):** `frontend-design`, `accessibility-ux`, `quality-assurance` *(atualizada com `1024px`)*, `frontend-implementation` *(frontmatter corrigido de Cat D -> A/C)*, `seo-engineering`, `performance-engineering`, `motion-design` *(reestruturada na A4 de Cat D -> A/C)*.
- **Categoria B — Especializadas e Contextuais (17):**
  - `21st-*` (`8` skills, `60.071 B` em `SKILL.md`): mantidas especializadas (condicionadas a pre-flight `401`/login).
  - `higgsfield-*` (`9` skills, `83.776 B` em `SKILL.md` + `861.908 B` em `references/` + `380.139 B` auxiliares): mantidas especializadas e condicionadas ao pre-flight/sandbox/créditos. *(Ponto de atenção preservado sem alterar skills terceiras: `higgsfield-websites` possui `714 KB` extras e gatilhos amplos no frontmatter; `higgsfield-generate`/`marketplace-cards`/`product-photoshoot`/`soul-id`/`youtube-thumbnail` contêm instruções Unix `curl ... | sh`)*.

### 2.4 Os 12 Comandos e 12 Workflows

| Par | Pré-A4 | Pós-A4 | Ações Realizadas |
|---|---|---|---|
| `init-project` | **A** | **A** | Preservado (padrão ouro A2.1) |
| `new-landing-page` | **A + C** | **A + C** | Preservado (padrão ouro A3.1) |
| `new-feature` | **D** (`Static Export`, `Server Components`, `validate` fixos, `FEATURE_COMPATIBILITY_MATRIX.md` sem pasta, `Serena`) | **A + C** | Harmonizado com projeto independente, caminho corrigido (`docs/architecture/...`), backend/security condicionais |
| `bugfix` | **D** (`audit:quality`, `test:e2e` fixos, `Serena`, `rg` sem condicional) | **A + C** | Suíte nativa do projeto, suporte a backend, sem `Serena`, `Select-String` |
| `new-website` | **D** (`audit:*` fixo, `"kit adaptado"`, `Serena`) | **B + C** | Condicionamento ao WEB TEMPLATE vs `init-project.md`, protocolo sandbox |
| `new-page` | **D** (`test:e2e`/`audit:accessibility` fixos, `Serena`) | **A + C** | Stack/comandos detectados no alvo, sem `Serena` |
| `new-section` | **D** (`Static Export` na conclusão, `Serena`) | **A + C** | Compatível com design system local, papéis explicitados, sem `Serena` |
| `seo-audit` | **D** (`validate:seo` e `audit:lighthouse` fixos, `Serena`) | **A + C** | `validate:seo` restrito ao boilerplate, sem `Serena` |
| `performance-audit` | **D** (`Static Export/Runtime` no objetivo, `audit:lighthouse` fixo) | **A + C** | Medição agnóstica por projeto, `lighthouserc.json`/`reports/lighthouse/` restritos ao WEB TEMPLATE |
| `accessibility-audit` | **D** (divergência Cmd vs Wf e scripts fixos) | **A + C** | Alinhados Cmd e Wf, revisão manual obrigatória e suporte independente |
| `design-review` | **B** *(faltava citar Registry/Guide/sandbox)* | **B** | Adicionado Registry, Guide, 3 estados Higgsfield e protocolo `EACCES` |
| `pre-deploy` | **D** (scripts fixos e conflito read-only Cmd vs Wf) | **A + C** | Alinhado read-only, suporte explícito a APIs/backends, sites estáticos e WEB TEMPLATE |

### 2.5 Camada de Conhecimento e Referências (`.ai-workspace/`)

- **9 READMEs de `.ai-workspace/knowledge/` (`2.397 B`):** 4 já agnósticos (`accessibility`, `conversion`, `design`, `seo`); os **5 acoplados** (`architecture`, `content`, `deployment`, `frontend`, `performance`) foram saneados (Categoria D -> **A + C**), corrigindo o link quebrado [`docs/architecture/CONTENT_ARCHITECTURE.md`](../../architecture/CONTENT_ARCHITECTURE.md) em `content/README.md`.
- **`.ai-workspace/references/EXTERNAL_TOOLS_EVALUATION.md` (`5.290 B`):** mantida como registro histórico W2 com aviso operacional atualizado apontando para Registry e Guia Ambiental.

---

## 3. Análise de Eficiência de Contexto

1. **Custo Fixo de Boot (`12.582 B` em `opencode.jsonc` `instructions` + `884 B` de `AGENTS.md` + `15.550 B` de frontmatters das 29 skills):**
   - `opencode.jsonc` já aplica corretamente carregamento progressivo (workflows **não** entram em `instructions`).
   - O maior peso de frontmatter vem das 17 skills externas: `higgsfield-*` (`8.308 B` = `53,4%`) + `21st-*` (`5.524 B` = `35,5%`) = **`88,9%` do peso de metadados de skills**, enquanto as 12 skills do núcleo ocupam apenas **`1.718 B` (`11,0%`)**.
2. **Peso de `references/` e risco no `Repomix`:**
   - As subpastas `references/` e scripts de `higgsfield-*` somam **`1.242.047 bytes` (`~1,24 MB`)**, incluídos por padrão quando `repomix.config.json` usa `.agents/**/*`. O risco foi mitigado operacionalmente por `AGENT_FRAMEWORK.md:13` e `AI_CAPABILITY_REGISTRY.md:60` exigindo `includePatterns` filtrado (excluindo `higgsfield-*/references/**`), preservando `repomix.config.json` intacto conforme restrição desta sprint.
3. **Duplicação estrutural entre camadas (ponto de atenção arquitetural):**
   - Os 5 agentes continuam representados em `opencode.jsonc`, `.opencode/agents/*.md`, `.agents/roles/*.md` e resumidos em `FRAMEWORK_INDEX.md`. A Sprint A4 eliminou as divergências textuais entre essas cópias, mantendo uma única fonte de verdade funcional alinhada ao `AI_CAPABILITY_REGISTRY.md`.
