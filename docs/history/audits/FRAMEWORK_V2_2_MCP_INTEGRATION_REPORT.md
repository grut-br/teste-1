# Relatório de Integração MCP — Evolução do Framework V2.1.0 para V2.2

**Data:** 2026-11-10  
**Escopo:** Evolução exclusiva da infraestrutura de ferramentas, MCPs, skills, agentes e workflows do ambiente de desenvolvimento para a versão **V2.2**. Nenhum código de aplicação, template de produção ou dependência do `package.json` foi alterado.

---

## 1. Diagnóstico Inicial do Ambiente

- **Sistema Operacional:** Windows (PowerShell).
- **IDE e Agente de Programação:** Google Antigravity (`agy` CLI / Antigravity IDE) operando em conjunto com a estrutura **OpenCode V2** (`@opencode/cli@2.2.5`) definida no repositório.
- **Estrutura do Framework V2.1.0 encontrada:**
  - `opencode.jsonc` e `.opencode/agents/` com 5 agentes (`manager`, `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist`).
  - `.opencode/commands/` e `.agents/workflows/` com 10 workflows operacionais.
  - `.agents/skills/` com 10 skills modulares do núcleo.
  - `.agents/roles/` e `.agents/rules/` com governança e políticas de decisão.
- **MCPs configurados anteriormente:**
  - `opencode.jsonc`: nenhum bloco `mcp` registrado anteriormente.
  - `C:\Users\lucas\.gemini\config\mcp_config.json`: arquivo existente porém vazio (`0 bytes`), sem MCPs prévios.

---

## 2. MCPs Configurados

Ambos os serviços foram registrados utilizando seus endpoints oficiais via transporte **Streamable HTTP**:

| Servidor MCP | Endpoint Oficial | Método de Autenticação | Onde Foi Registrado |
|---|---|---|---|
| **21st.dev MCP** (`21st`) | `https://21st.dev/api/mcp` | CLI local (`21st login`) e header `x-api-key: "{env:API_KEY_21ST}"` para clientes HTTP | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `C:\Users\lucas\.gemini\config\mcp_config.json` |
| **Higgsfield MCP** (`higgsfield`) | `https://mcp.higgsfield.ai/mcp` | OAuth 2.1 oficial iniciado pelo cliente MCP (`openid email offline_access`) | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `C:\Users\lucas\.gemini\config\mcp_config.json` |

---

## 3. CLI e Skills Instaladas (21st.dev)

- **CLI Oficial:** `@21st-dev/cli@1.18.0` instalado globalmente (`npm i -g @21st-dev/cli`).
- **Autenticação CLI:** Sessão já autenticada localmente via `21st login` (conta `programacaopls`, credencial armazenada exclusivamente no ambiente local do usuário, sem exposição de tokens).
- **Skills Oficiais Instaladas (`npx @21st-dev/cli install-skill`):**
  As 8 skills oficiais verificadas do pacote `21st-design-runtime` estão instaladas globalmente (`~/.claude/skills`, `~/.cursor/skills`, `~/.codex/skills`) e foram sincronizadas em `.agents/skills/` para descoberta nativa pelo OpenCode V2 e pelo Google Antigravity:
  1. `21st-cli-use` (`v1.0.1`)
  2. `21st-ai` (`v1.1.0`)
  3. `21st-registry` (`v1.0.0`)
  4. `21st-design-sync` (`v1.0.0`)
  5. `21st-ui-build` (`v1.0.1`)
  6. `21st-ui-explore` (`v1.0.1`)
  7. `21st-ui-review` (`v1.0.0`)
  8. `21st-video` (`v1.0.1`)

---

## 4. Agentes e Workflows Atualizados

### 4.1. Agentes Atualizados (Preservando os 5 Papéis Canônicos)

- **Manager Agent (`manager`):**
  - Atualizado em `opencode.jsonc`, `.opencode/agents/manager.md`, `.agents/roles/MANAGER.md` e `.agents/rules/AGENT_FRAMEWORK.md`.
  - Reconhece quando delegar pesquisa/adaptação de componentes de UI ao `frontend-specialist` (com uso opcional do 21st.dev) e quando acionar o `design-specialist` como **Visual / Creative Agent** para recursos visuais no Higgsfield MCP (exigindo autorização explícita do usuário antes de consumir créditos).
- **Frontend Agent (`frontend-specialist`):**
  - Atualizado em `opencode.jsonc`, `.opencode/agents/frontend-specialist.md`, `.agents/roles/FRONTEND_SPECIALIST.md` e `.agents/skills/frontend-implementation/SKILL.md`.
  - Orientado a definir primeiro a direção visual, consultar tokens e padrões locais (`src/config/visual.ts`, `src/styles/globals.css`), pesquisar e inspecionar componentes no 21st.dev antes de implementar, adaptá-los ao Design System sem dependências desnecessárias e validar `lint`, `typecheck` e `build`.
- **Visual / Creative Agent (`design-specialist`):**
  - Para não aumentar desnecessariamente a complexidade do Framework nem quebrar a invariante de 5 agentes, o papel existente `design-specialist` foi expandido para atuar também como **Visual / Creative Agent** (`opencode.jsonc`, `.opencode/agents/design-specialist.md`, `.agents/roles/DESIGN_SPECIALIST.md` e `.agents/skills/frontend-design/SKILL.md`).
  - Autorizado a utilizar o **Higgsfield MCP** (geração de imagens, vídeos, upscale, remoção de fundo e expansão) **exclusivamente mediante autorização explícita do usuário**, respeitando identidade da marca, direção de arte, proporção/resolução, coerência com o conteúdo e limites de créditos.

### 4.2. Workflows Atualizados (Uso Pertinente e Não Obrigatório)

- `.agents/workflows/new-landing-page.md` (`landing-page`): inclui pesquisa opcional de referências/componentes no 21st.dev e avaliação opcional de mídia personalizada no Hero via Higgsfield MCP (mediante autorização).
- `.agents/workflows/new-section.md`, `.agents/workflows/new-page.md` e `.agents/workflows/new-website.md` (`new-feature` / criação de seções, páginas e sites): incluem busca opcional de componentes adequados no 21st.dev (adaptados aos tokens locais) e avaliação de imagens personalizadas (ex.: Hero institucional) via Higgsfield MCP sob autorização.
- `.agents/workflows/design-review.md` (`review`): incorpora o uso opcional de referências do 21st.dev e `21st review` como apoio comparativo, sem execução implícita de operações pagas.

---

## 5. Arquivos Criados ou Modificados

### Arquivos Criados
- `.agents/plugins/mcp-integrations/plugin.json` — Manifesto do plugin de workspace para o Google Antigravity.
- `.agents/plugins/mcp-integrations/mcp_config.json` — Configuração dos servidores MCP `21st` e `higgsfield` no workspace.
- `.agents/skills/21st-cli-use/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-ai/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-registry/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-design-sync/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-ui-build/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-ui-explore/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-ui-review/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `.agents/skills/21st-video/SKILL.md` — Skill oficial 21st.dev sincronizada no workspace.
- `docs/development/MCP_INTEGRATIONS.md` — Documentação completa de operação, governança, autenticação, custos, troubleshooting e desativação dos MCPs.
- `FRAMEWORK_V2_2_MCP_INTEGRATION_REPORT.md` — Este relatório consolidado da evolução V2.2.

### Arquivos Modificados
- `C:\Users\lucas\.gemini\config\mcp_config.json` — Registro global dos MCPs `21st` e `higgsfield` no Google Antigravity (arquivo anteriormente vazio).
- `opencode.jsonc` — Adição do bloco `mcp.servers` (`21st` e `higgsfield`) e atualização das instruções de sistema dos agentes `manager`, `frontend-specialist` e `design-specialist`.
- `.opencode/agents/manager.md` — Instruções de delegação V2.2.
- `.opencode/agents/frontend-specialist.md` — Instruções de uso criterioso do 21st.dev.
- `.opencode/agents/design-specialist.md` — Instruções como Visual / Creative Agent e governança do Higgsfield MCP.
- `.agents/roles/MANAGER.md` — Responsabilidades de orquestração dos novos MCPs.
- `.agents/roles/FRONTEND_SPECIALIST.md` — Regras de descoberta e adaptação com 21st.dev.
- `.agents/roles/DESIGN_SPECIALIST.md` — Regras de produção visual e proteção de créditos com Higgsfield MCP.
- `.agents/rules/AGENT_FRAMEWORK.md` — Inclusão das regras globais 11 (proteção de segredos) e 12 (proibição de consumo de créditos sem autorização).
- `.agents/skills/frontend-implementation/SKILL.md` — Integração com o fluxo de componentes 21st.dev.
- `.agents/skills/frontend-design/SKILL.md` — Integração com exploração 21st.dev e mídia autorizada via Higgsfield MCP.
- `.agents/workflows/new-landing-page.md` — Uso opcional dos MCPs em landing pages.
- `.agents/workflows/new-section.md` — Uso opcional dos MCPs em novas seções.
- `.agents/workflows/new-page.md` — Uso opcional dos MCPs em novas páginas.
- `.agents/workflows/new-website.md` — Uso opcional dos MCPs em novos sites.
- `.agents/workflows/design-review.md` — Uso opcional de referências em revisões visuais.
- `.ai-workspace/references/EXTERNAL_TOOLS_EVALUATION.md` — Registro da avaliação do 21st.dev MCP e Higgsfield MCP.
- `docs/architecture/ARCHITECTURE_DECISIONS.md` — Adição do `ADR-V2.2-001`.
- `scripts/validate-agent-framework.mjs` — Atualização para validar as 10 skills base + 8 skills 21st.dev + 2 servidores MCP em `opencode.jsonc` e no plugin Antigravity.
- `README.md` e `PROJECT_STATUS.md` — Referência à documentação de integrações MCP e atualização de status para Framework V2.2.

---

## 6. Resultado dos Testes Não Destrutivos

1. **Disponibilidade e Autenticação do 21st.dev (`https://21st.dev/api/mcp`):**
   - `21st whoami`: **PASS** (`Logged in as programacaopls`).
   - `21st usage --json` (chamada não destrutiva via MCP `get_usage`): **PASS** (`tier: "free"`, `freeRetrievalsRemaining: 2/2`, `aiGenerationEnabled: false`). Nenhuma quota de recuperação de código ou crédito foi consumida.
   - `21st search "hero" --type c --limit 2`: **PASS** (retornou catálogo de componentes gratuitamente).
   - `21st skills check --global`: **PASS** (todas as 8 skills oficiais íntegras e verificadas por hash SHA-256).
2. **Disponibilidade e Descoberta OAuth do Higgsfield MCP (`https://mcp.higgsfield.ai/mcp`):**
   - Teste HTTP `POST` (`initialize` JSON-RPC 2.0 sem geração de mídia): **PASS** — endpoint ativo, respondeu `HTTP 401 Unauthorized` com header oficial MCP OAuth 2.1:
     `WWW-Authenticate: Bearer resource_metadata="https://mcp.higgsfield.ai/.well-known/oauth-protected-resource/mcp", scope="openid email offline_access"`.
   - **Zero créditos consumidos:** nenhuma ferramenta de geração de imagem ou vídeo foi executada.
3. **Integridade do Framework e Validações do Projeto:**
   - `npm run validate:framework`: **PASS** (`10 skills base + 8 skills 21st.dev, 10 workflows, 5 papéis, 2 MCPs`).
   - `npm run lint`: **PASS** (0 erros/avisos).
   - `npm run typecheck`: **PASS** (0 erros TypeScript).
   - `npm run audit:quality` (`validate:performance`, `validate:accessibility`, `validate:security`): **PASS**.

---

## 7. Etapas Pendentes de Autenticação (Ação do Usuário)

1. **Higgsfield CLI & MCP (Autenticado):**
   - CLI oficial `@higgsfield/cli` instalado globalmente, autenticado via `higgsfield auth login` (`programacaopls@gmail.com`, workspace `Private` selecionado, 10 créditos preservados intactos) e 9 skills oficiais (`higgsfield-*`) instaladas em `.agents/skills/`.
   - Caso utilize o conector MCP remoto (`https://mcp.higgsfield.ai/mcp`) diretamente pela UI de conectores do IDE, basta autenticar com a mesma conta OAuth quando solicitado.
2. **21st.dev via Cliente MCP HTTP Direto (Opcional):**
   - O CLI `21st` já está autenticado (`programacaopls`). Caso deseje usar também o conector MCP HTTP direto em sessões que exijam a variável `API_KEY_21ST`, defina `$env:API_KEY_21ST` no seu perfil local do PowerShell com uma chave obtida em `https://21st.dev/settings/api-keys` (nunca adicione essa chave a arquivos versionados).

---

## 8. Problemas Encontrados e Soluções Adotadas

- **Escopo de instalação das skills pelo `@21st-dev/cli`:** O comando `npx @21st-dev/cli install-skill` instala as skills oficiais apenas nos diretórios `~/.claude/skills`, `~/.cursor/skills` e `~/.codex/skills`. Para garantir compatibilidade total com o **OpenCode V2** e o **Google Antigravity** (que leem `.agents/skills/`), as 8 skills oficiais verificadas foram sincronizadas diretamente para `.agents/skills/` e incluídas na verificação de integridade `npm run validate:framework`.

---

## 9. Confirmação de Preservação e Segurança

- Todas as configurações, skills, workflows, agentes e regras da versão V2.1.0 foram preservados.
- Nenhum token, credencial ou chave de API foi exposto em arquivos de configuração, documentação ou neste relatório.
- Nenhuma dependência externa foi adicionada ao `package.json` do projeto web.
