# Relatório — Sprint V2.2-FINAL-02: A5 Integrity Verification & Governance Hardening

**Data:** 2026-12-19  
**Branch:** `main` (zero commits automáticos)  
**Escopo:** Auditoria real de integridade, prevenção de drift e governança do Agent Framework V2.2 (zero alterações em `src/`, WEB TEMPLATE ou landing page isolada)  
**Veredito Final:** **APROVADO** *(nenhum P0 ou P1 pendente; 38/38 testes automatizados aprovados)*

---

## 1. Status Original da Sprint A5

- **Nenhum relatório (`SPRINT_A5_COMPLETION_REPORT.md`) ou prompt arquivado da Sprint A5 existe no repositório** (`docs/history/**` e raiz verificados).
- O relatório [`SPRINT_A4_COMPLETION_REPORT.md`](docs/history/sprints/SPRINT_A4_COMPLETION_REPORT.md) registra explicitamente na Seção 13: *"Aguardando avaliação humana; a Sprint A5 não foi iniciada automaticamente."*
- Portanto, a **Sprint A5 nunca havia sido executada como sprint formal separada**. Esta auditoria reconstruiu os requisitos a partir do prompt atual, do `SPRINT_FINAL_V2_2_COMPLETION_REPORT.md` e da inspeção direta dos arquivos reais.

---

## 2. Matriz Resumida de Requisitos A5

| Requisito A5 | Situação | Evidência | Pendência |
|---|---|---|---|
| **2.1 Consistência dos agentes** (`opencode.jsonc`, `.opencode/agents/*.md`, `.agents/roles/*.md`) | **Atendido** *(drift textual menor corrigido)* | 5 papéis canônicos idênticos nos 3 locais; `qa-specialist` com `edit: deny` em `opencode.jsonc` e `qa-specialist.md`; strings `system` em `opencode.jsonc` alinhadas com `Select-String`, `EACCES 127.0.0.1` e sandbox `higgsfield` | Nenhuma bloqueadora |
| **2.2 Governança das 17 skills externas** (`21st-*` e `higgsfield-*`) | **Atendido** *(documentação e trava automatizada adicionadas)* | Todas as 17 `SKILL.md` intactas; `skills-lock.json` registra SHA-256 para as 9 `higgsfield-*`; detectado `curl ... \| sh`/`bash` em 7 de 9 `higgsfield-*`; nova seção 4.4 em `AI_CAPABILITY_REGISTRY.md` proíbe execução automática e exige aprovação de créditos; teste `A5-4` | Decisão humana opcional: incluir ou não as 8 `21st-*` em lockfile |
| **2.3 Segurança do Repomix** (`repomix.config.json`) | **Atendido** *(endurecido)* | `enableSecurityCheck: true`; adicionados padrões `**/.env`, `**/.env.*`, `!**/.env.example`, `**/*.jks`, `**/*.keystore`, `**/id_rsa*`, `**/id_ed25519*`, `**/*.kdbx`, `**/credentials*.json`, `**/service-account*.json`, `**/.npmrc`, `**/*.sqlite*`, `**/*.db`, `**/*.bak` e `.agents/skills/higgsfield-*/references/**`; teste `A5-3` | Nenhuma |
| **2.4 Carregamento condicional de regras** (`PROJECT_GOVERNANCE.md`) | **Atendido** *(glob global removido)* | `opencode.jsonc` trocado de `".agents/rules/*.md"` para lista explícita (`AGENT_FRAMEWORK.md`, `DECISION_POLICY.md`); `PROJECT_GOVERNANCE.md` referenciada apenas em `AGENTS.md` (consumidor WEB TEMPLATE); teste `A5-1` | Nenhuma |
| **2.5 Integridade dos recursos** (MCPs, `serena`, scripts, contagens, testes) | **Atendido** *(plugin `mcp_config.json` sincronizado)* | `"disabled": true` adicionado em `serena` no `.agents/plugins/mcp-integrations/mcp_config.json`; `validate:framework` (`29` skills, `12` workflows/comandos, `5` papéis, `5` MCPs); `lint` e `typecheck` limpos; `38/38` testes; teste `A5-2` | Decisão humana opcional: login `21st` / OAuth `higgsfield` / Docker para `serena` |

---

## 3. Evidências Detalhadas por Requisito

### 3.1 Consistência dos Agentes
- Inspecionados: `opencode.jsonc`, `.opencode/agents/{manager,frontend-specialist,design-specialist,seo-specialist,qa-specialist}.md` e `.agents/roles/{MANAGER,FRONTEND_SPECIALIST,DESIGN_SPECIALIST,SEO_SPECIALIST,QA_SPECIALIST}.md`.
- **Contagens e papéis:** exatamente **5** agentes canônicos em todos os 3 níveis (zero agentes duplicados ou não canônicos).
- **Permissões:** `qa-specialist` mantém `edit: deny` tanto em `opencode.jsonc` quanto em `.opencode/agents/qa-specialist.md`.
- **Drift encontrado e corrigido:** o bloco `system` inline em `opencode.jsonc` ainda omitia `Select-String`, o protocolo `EACCES 127.0.0.1` e a nota de bloqueio de sandbox do `higgsfield` presentes nos `.md` canônicos. Todos os 5 resumos foram sincronizados.

### 3.2 Governança das 17 Skills Externas
- Verificação estática não destrutiva das **17 skills externas** (`8` `21st-*` e `9` `higgsfield-*`): todas possuem `SKILL.md` válido com frontmatter.
- **Achado de segurança relevante:** **7 de 9** skills `higgsfield-*` contêm exemplos de instalação remota via `curl ... | sh` / `bash` em `SKILL.md` (`higgsfield-brandkit`, `higgsfield-generate`, `higgsfield-marketplace-cards`, `higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-websites`, `higgsfield-youtube-thumbnail`). Nenhum comando foi executado e nenhum arquivo de terceiro foi alterado.
- **Proveniência:** `skills-lock.json` contém hashes SHA-256 verificáveis para as **9 skills `higgsfield-*`**, mas **não** inclui as **8 skills `21st-*`**.
- **Mitigação implementada:** adicionada a seção **4.4 Governança e Segurança de Skills Externas** em [`AI_CAPABILITY_REGISTRY.md`](AI_CAPABILITY_REGISTRY.md), garantindo precedência do framework, proibição explícita de execução automática de comandos remotos e autorização explícita para créditos/operações pagas.

### 3.3 Segurança do Repomix (`repomix.config.json`)
- Verificado sem gerar pacote de saída (evitando exposição de segredos).
- `security.enableSecurityCheck` já estava `true`.
- **Lacunas encontradas e corrigidas:**
  1. `ignore.customPatterns` não listava explicitamente `.env` em subdiretórios (`**/.env`, `**/.env.*`, `!**/.env.example`), keystores (`**/*.jks`, `**/*.keystore`), chaves SSH (`**/id_rsa*`, `**/id_ed25519*`), bancos/cofres (`**/*.kdbx`, `**/*.sqlite*`, `**/*.db`), `**/credentials*.json`, `**/service-account*.json`, `**/.npmrc` e `**/*.bak`.
  2. `include: ["src/**/*", "docs/**/*", ".agents/**/*"]` permitia que `.agents/skills/higgsfield-*/references/**` (~862 KB de referências externas) entrasse no pacote padrão.
- Todos esses padrões foram adicionados em `ignore.customPatterns`.

### 3.4 Carregamento Condicional de Regras (`PROJECT_GOVERNANCE.md`)
- **Descoberta crítica:** `opencode.jsonc:3` usava `"instructions": ["FRAMEWORK_INDEX.md", ".agents/rules/*.md"]`. Mesmo com aviso textual interno em `PROJECT_GOVERNANCE.md`, o glob `*.md` **carregava o arquivo globalmente em todas as sessões**.
- **Solução mais simples e segura:** substituído o glob em `opencode.jsonc` por lista explícita contendo apenas as regras verdadeiramente globais (`FRAMEWORK_INDEX.md`, `.agents/rules/AGENT_FRAMEWORK.md`, `.agents/rules/DECISION_POLICY.md`), e adicionado ponteiro condicional para `.agents/rules/PROJECT_GOVERNANCE.md` em `AGENTS.md` (raiz do consumidor WEB TEMPLATE).

### 3.5 Integridade dos Recursos e MCPs
- **Divergência encontrada e corrigida:** `serena` tinha `"disabled": true` em `opencode.jsonc`, mas **não** em `.agents/plugins/mcp-integrations/mcp_config.json`. Adicionado `"disabled": true` no plugin mantendo `command`/`args` compatíveis com `scripts/validate-agent-framework.mjs`.
- **Scripts de validação:** apenas `scripts/validate-agent-framework.mjs` (`npm run validate:framework`) pertence ao framework agnóstico; os demais `validate:*` são específicos do consumidor WEB TEMPLATE.

---

## 4. Problemas Encontrados e Classificação P0–P3

| ID | Arquivo afetado | Evidência | Impacto | Class. | Correção / Liberar V2.2? |
|---|---|---|---|---|---|
| **A5-01** | `docs/history/` (ausente) | Sem `SPRINT_A5_COMPLETION_REPORT.md` nem prompt A5 arquivado | Rastreabilidade histórica incompleta | **P2** | Registrado neste relatório. Não bloqueia. |
| **A5-02** | `opencode.jsonc` | Glob `".agents/rules/*.md"` carregava `PROJECT_GOVERNANCE.md` globalmente | Regras do WEB TEMPLATE injetadas em projetos independentes | **P1** | **Corrigido** (lista explícita + ponteiro em `AGENTS.md` + teste `A5-1`). Necessário. |
| **A5-03** | `.agents/plugins/mcp-integrations/mcp_config.json` | `serena` sem `"disabled": true` | Hosts lendo o plugin poderiam tentar iniciar `uvx`/Serena (WDAC) | **P2** | **Corrigido** (`"disabled": true` + teste `A5-2`). Recomendado. |
| **A5-04** | `repomix.config.json` | Faltavam exclusões de segredos em subdiretórios e `higgsfield-*/references/**` | Risco de inclusão acidental de credenciais e excesso de tokens | **P1** | **Corrigido** (exclusões adicionadas + teste `A5-3`). Necessário. |
| **A5-05** | `AI_CAPABILITY_REGISTRY.md` / `skills-lock.json` | 7/9 `higgsfield-*` com `curl \| sh`; 8 `21st-*` fora do lockfile | Risco de execução automática indevida ou gasto de créditos | **P2** | **Corrigido** (Seção 4.4 no Registry + teste `A5-4`). Recomendado. |
| **A5-06** | `opencode.jsonc` (`agents.*.system`) | Strings `system` sem `Select-String`, `EACCES 127.0.0.1` e bloqueio sandbox `higgsfield` | Drift textual menor frente a `.opencode/agents/*.md` | **P2** | **Corrigido** (alinhado com os `.md` canônicos). |
| **A5-07** | `scripts/validate-*.mjs` | Apenas `validate:framework` é agnóstico | Baixo; já isolado por documentação | **P3** | Documentado sem alterar scripts do WEB TEMPLATE. |
| **A5-08** | `tests/unit/framework-routing.test.mjs` | Sem testes travando itens A5 | Risco futuro de drift silencioso | **P2** | **Corrigido** (4 novos testes `A5-1`..`A5-4`; total `38/38`). |

*Nenhum problema **P0** foi encontrado.*

---

## 5. Arquivos Modificados / Criados

- **Modificados (apenas governança/config/testes do framework):**
  - `opencode.jsonc`
  - `.agents/plugins/mcp-integrations/mcp_config.json`
  - `repomix.config.json`
  - `AGENTS.md`
  - `AI_CAPABILITY_REGISTRY.md`
  - `tests/unit/framework-routing.test.mjs`
- **Criado:**
  - `SPRINT_V2_2_FINAL_02_A5_VERIFICATION_REPORT.md`
- **Preservados sem alteração:** todos os 17 arquivos de skills externas, 12 skills do núcleo, 12 workflows/comandos, 5 `.opencode/agents/*.md`, 5 `.agents/roles/*.md`, `src/`, `package.json`, `tsconfig.json`, `eslint.config.mjs` e `.ai-workspace/validation/landing-page-v2-test/`.

---

## 6. Resultados dos Testes e Validações

Todos executados com **exit code 0** após as correções:
- `npm run validate:framework`: **PASS** (`10 skills base + 2 skills full-stack + 8 skills 21st.dev + 9 skills Higgsfield (29 total), 12 workflows/comandos, 5 papéis consistentes, 5 MCPs configurados`)
- `npm run lint` (`eslint .`): **PASS** (`0` erros)
- `npm run typecheck` (`tsc --noEmit`): **PASS** (`0` erros)
- `node --test tests/unit/framework-routing.test.mjs`: **PASS** (**`38/38` testes** em **5 suítes** — todos os 34 testes originais preservados + 4 novos testes `A5-1`..`A5-4`)

---

## 7. Pendências e Decisões Humanas

1. **Lockfile para as 8 skills `21st-*`:** decidir se deseja registrar hashes SHA-256 em `skills-lock.json` (atualmente cobre apenas as 9 `higgsfield-*`).
2. **Credenciais / integrações externas no host:** `21st` CLI (`HTTP 401`), `higgsfield` MCP (OAuth 2.1) e `serena` (WDAC sem Docker/WSL2) permanecem restrições ambientais sob controle humano.
3. **Commit/tag de congelamento da V2.2:** nenhum commit Git foi criado automaticamente.

---

## 8. Veredito Final

**VEREDITO: APROVADO.**  
Nenhum P0 ou P1 permanece pendente. O **Agent Framework V2.2** está íntegro, consistente, protegido contra drift por **38 testes automatizados**, com carregamento real de regras isolado, `repomix.config.json` endurecido e governança explícita de skills externas — pronto para avaliação humana e eventual auditoria final do Passo 3.
