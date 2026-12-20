# Relatório de Evolução — Framework V2.2 (Etapa B + C)
## Agent Intelligence, Context Optimization & Quality Engineering

**Data:** 2026-11-10  
**Baseline preservado:** `FRAMEWORK_V2_2_MCP_INTEGRATION_REPORT.md` (MCPs `21st.dev` e `Higgsfield`, 5 agentes canônicos, 10 skills do núcleo + 8 skills `21st-*`).  
**Escopo:** Evolução exclusiva da infraestrutura de inteligência de código, otimização de contexto e engenharia de qualidade automatizada do Framework V2.2. Nenhum site de cliente foi implementado e nenhuma biblioteca de animação foi adicionada ao runtime (`dependencies`) do boilerplate.

---

## 1. Diagnóstico Inicial e Ferramentas Encontradas Antes da Tarefa

Antes de iniciar qualquer alteração, o ambiente foi auditado:

- **Sistema Operacional e Shell:** Windows 11 / PowerShell.
- **Clientes de Agentes:** Google Antigravity IDE (`agy` CLI) + OpenCode V2 (`@opencode/cli@2.2.7`).
- **Ferramentas já presentes na máquina:**
  - `node` (`v24.11.1`), `npm`, `npx`.
  - `@21st-dev/cli@1.18.0` (autenticado como `programacaopls`).
  - `uv` (`v0.10.11` em `C:\Users\lucas\.local\bin\uv.exe`) e `uvx`.
  - Python `3.14.5` (`C:\Users\lucas\AppData\Local\Python\bin\python.exe`).
  - Navegadores instalados: Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) e Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`).
- **Ferramentas ausentes antes da tarefa:**
  - `repomix` (não instalado).
  - `serena-agent` (não instalado em `uv tool list`).
  - `@playwright/test` e `@axe-core/playwright` (ausentes; a pasta `tests/` continha apenas diretórios vazios `tests/e2e`, `tests/accessibility`, `tests/unit`).
  - `@lhci/cli` / `lighthouse` (não instalado).
  - `FRAMEWORK_INDEX.md` e `AI_ARSENAL.md` (ainda não criados).
- **Gargalo de contexto identificado no diagnóstico:**
  - O arquivo `opencode.jsonc` continha `"instructions": [".agents/rules/*.md", ".agents/workflows/*.md"]`, o que injetava todos os 10 workflows simultaneamente no prompt base de todos os agentes em todas as interações.

---

## 2. Ferramentas Instaladas e Camadas Arquiteturais

As ferramentas foram estritamente separadas por camada para manter o runtime dos sites enxuto:

| Camada | Ferramentas / Pacotes | Onde Foi Instalado | Impacto no Bundle de Produção (`dependencies`) |
|---|---|---|---|
| **1. Ferramentas Globais de Ambiente** | `repomix@1.19.0`, `@lhci/cli`, `serena-agent@2.1.1.dev0` | Global (`npm -g` e `uv tool install`) | **Zero** (`0 B`) |
| **2. MCPs para Agentes** | `context7`, `serena`, `repomix` (+ `21st` e `higgsfield` preservados) | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `C:\Users\lucas\.gemini\config\mcp_config.json` | **Zero** (`0 B`) |
| **3. Ferramentas de Teste e Auditoria (`devDependencies`)** | `@playwright/test`, `@axe-core/playwright` | `package.json` (`devDependencies`) | **Zero** (`0 B` — `npm audit --omit=dev` permanece com **0 vulnerabilidades**) |
| **4. Bibliotecas de Animação Seletivas** | `gsap` (+ ScrollTrigger), `motion`, `@rive-app/react-canvas` | Documentadas em `AI_ARSENAL.md` e `.agents/skills/motion-design/SKILL.md` (não instaladas no boilerplate) | **Zero** (`0 B` — instaladas apenas por projeto quando exigido) |

---

## 3. MCPs Configurados e Métodos de Autenticação

Todos os MCPs anteriores (`21st` e `higgsfield`) foram **integralmente preservados**. Foram adicionados:

1. **Context7 MCP (`context7`):**
   - **Endpoint Oficial:** `https://mcp.context7.com/mcp` (Streamable HTTP).
   - **Autenticação:** Pública sem chave (`oauth: false` em `opencode.jsonc`) com suporte opcional a chave de API ou `opencode mcp auth context7` para limites estendidos.
   - **Ferramentas expostas e validadas:** `resolve-library-id` e `query-docs`.
2. **Repomix CLI & MCP (`repomix`):**
   - **Comando MCP:** `repomix --mcp` (Stdio).
   - **Configuração de Segurança:** `repomix.config.json` na raiz do projeto com `security.enableSecurityCheck: true` (Secretlint ativo), respeitando `.gitignore` e bloqueando `.env`, `.env.*`, `*.pem`, `*.key`, `node_modules/`, `.next/` e `out/`.
3. **Serena MCP (`serena`):**
   - **Comando Oficial:** `uvx --from git+https://github.com/oraios/serena serena start-mcp-server --context ide-assistant --project .`.
   - **Pacote instalado:** `serena-agent==2.1.1.dev0` instalado em `C:\Users\lucas\AppData\Roaming\uv\tools\serena-agent` (com override `pyyaml>=6.0.3` para Python 3.14).
   - **Estado e índice local:** utiliza `.serena/` na raiz do projeto (adicionado ao `.gitignore`), inicializável via `serena project index` e removível excluindo `.serena/`.
   - **Diagnóstico de compatibilidade no Windows 11:** o recurso **Controle Inteligente de Aplicativos (Smart App Control / WDAC — `os error 4551`)** do Windows bloqueia a execução de binários trampoline gerados localmente pelo `uv` em `~/.local/bin/serena.exe`. Conforme a regra da tarefa (*"Se houver incompatibilidade, documente e apresente alternativa oficial"*), o servidor foi deixado com `"disabled": true` em `opencode.jsonc` para evitar falha de inicialização, e a alternativa oficial da Oraios via **Docker** (`ghcr.io/oraios/serena:latest`) ou liberação de política WDAC foi documentada em `docs/development/MCP_INTEGRATIONS.md`.

---

## 4. Otimização de Memória e Contexto dos Agentes

Sem criar uma arquitetura paralela, a estrutura documental foi consolidada seguindo o princípio **Framework First, Skills Second**:

1. **Remoção de Workflows do Contexto Global Fixo:**
   - Em `opencode.jsonc`, `"instructions"` foi alterado de `[".agents/rules/*.md", ".agents/workflows/*.md"]` para `["FRAMEWORK_INDEX.md", ".agents/rules/*.md"]`.
   - **Economia mensurável de contexto:** os 11 arquivos de workflow (~5,8 KB / ~1.450 tokens por turno) deixaram de ser injetados concomitantemente em todas as mensagens de todos os agentes, passando a ser carregados sob demanda apenas quando o respectivo workflow é acionado.
2. **Ponto de Entrada Único (`FRAMEWORK_INDEX.md`):**
   - Define o protocolo de carregamento seletivo (`MICRO TASK / Fast Track`, `STANDARD TASK`, `COMPLEX TASK` e `REVIEW TASK`) e referencia como fonte única `PROJECT_STATUS.md`, `AI_ARSENAL.md` e `docs/architecture/ARCHITECTURE_DECISIONS.md`.
3. **Catálogo e Matriz de Decisão (`AI_ARSENAL.md`):**
   - Diferencia claramente o papel de **Context7** (documentação oficial por versão), **Serena** (navegação semântica de símbolos/referências no código) e **Repomix** (empacotamento seletivo sob demanda para análises arquiteturais amplas), além de documentar **GSAP + ScrollTrigger**, **Motion** e **Rive**.

---

## 5. Atualização dos Cinco Agentes Canônicos, Skills e Workflows

### 5.1. Os Cinco Agentes Canônicos Preservados e Atualizados
- **`manager`** (`opencode.jsonc`, `.opencode/agents/manager.md`, `.agents/roles/MANAGER.md`): aplica Fast Track em microtarefas, decide quando acionar Context7 e Repomix, define o nível de validação e evita acionamentos redundantes.
- **`frontend-specialist`** (`opencode.jsonc`, `.opencode/agents/frontend-specialist.md`, `.agents/roles/FRONTEND_SPECIALIST.md`): utiliza Context7 para documentação técnica, Serena para navegação semântica, 21st.dev para componentes e seleciona criteriosamente entre CSS, GSAP, Motion ou Rive.
- **`design-specialist`** (`opencode.jsonc`, `.opencode/agents/design-specialist.md`, `.agents/roles/DESIGN_SPECIALIST.md`): mantém 21st.dev e Higgsfield MCP (sempre exigindo autorização explícita do usuário antes de consumir créditos) e consulta Context7 para ferramentas visuais.
- **`seo-specialist`** (`opencode.jsonc`, `.opencode/agents/seo-specialist.md`, `.agents/roles/SEO_SPECIALIST.md`): utiliza Context7 para especificações oficiais de SEO, Serena para inspecionar rotas/metadados e atua em conjunto com Lighthouse CI nas auditorias de SEO.
- **`qa-specialist`** (`opencode.jsonc`, `.opencode/agents/qa-specialist.md`, `.agents/roles/QA_SPECIALIST.md`): lidera a estratégia de testes reais em navegador com Playwright CLI, axe-core e Lighthouse CI, exigindo evidências antes de aprovar entregas.

### 5.2. Skills Atualizadas (`.agents/skills/`)
- `motion-design/SKILL.md` — matriz seletiva para CSS nativo, GSAP + ScrollTrigger, Motion e Rive, com obrigatoriedade de `prefers-reduced-motion` e resiliência de conteúdo.
- `frontend-implementation/SKILL.md` — integração com Context7, Serena, 21st.dev e animação seletiva.
- `quality-assurance/SKILL.md` — execução integrada de Playwright CLI, axe-core e Lighthouse CI.
- `accessibility-ux/SKILL.md` — automação com `@axe-core/playwright`, classificação por severidade e revisão manual obrigatória.
- `performance-engineering/SKILL.md` — medição com Lighthouse CI e orçamento de JS/animações.
- `seo-engineering/SKILL.md` — uso de Context7, Serena e auditoria SEO do Lighthouse CI.

### 5.3. Workflows Atualizados (`.agents/workflows/` e `.opencode/commands/`)
- Atualizados: `new-landing-page.md`, `new-website.md`, `new-page.md`, `new-section.md`, `bugfix.md`, `design-review.md`, `accessibility-audit.md`, `performance-audit.md`, `seo-audit.md`, `pre-deploy.md`.
- Criados: `.agents/workflows/new-feature.md` e `.opencode/commands/new-feature.md`.

---

## 6. Scripts Criados/Modificados e Resultados dos Testes Reais

### Novos Scripts em `package.json`
- `npm run test:e2e`: executa `playwright test tests/e2e` usando Google Chrome local (`playwright.config.ts`).
- `npm run test:e2e:ui`: executa `playwright test --ui`.
- `npm run audit:accessibility`: executa `playwright test tests/accessibility` (`@axe-core/playwright`).
- `npm run audit:lighthouse`: executa `node scripts/audit-lighthouse.mjs` (`lhci autorun --config=lighthouserc.json`).

### Resultados das Execuções de Validação

1. **Context7 MCP (`https://mcp.context7.com/mcp`):**
   - Handshake JSON-RPC `initialize` e `tools/list`: **PASS** (`HTTP 200`, `Context7 v4.5.0`, ferramentas `resolve-library-id` e `query-docs` ativas).
2. **Repomix CLI & MCP (`v1.19.0`):**
   - Empacotamento seguro de teste (`src/config/**`): **PASS** (5 arquivos, `1.913 tokens`, Secretlint: `✔ No suspicious files detected`).
   - Handshake JSON-RPC `initialize` via `repomix --mcp`: **PASS** (`repomix-mcp-server v1.19.0`).
3. **Playwright CLI (`npm run test:e2e`):**
   - **6/6 testes aprovados (`10.5s`)**:
     - Rota `/` validada sem overflow horizontal e sem erros de execução nos viewports **1440px (Desktop)**, **768px (Tablet)**, **375px (Mobile)** e **320px (Mobile compacto)**.
     - Rota `/components` validada em mobile (`375px`): abertura do menu mobile (`aria-expanded`), Hero, CTAs, acordeão de FAQ (`<details>`) e links.
     - Rota `/conversion` validada: submissão vazia aciona validação local acessível (`role="alert"`) sem disparar mensagens externas.
4. **axe-core + Playwright (`npm run audit:accessibility`):**
   - **3/3 testes aprovados (`10.3s`)**:
     - Rota `/`: **0 violações** (`critical: 0, serious: 0, moderate: 0, minor: 0`).
     - Rota interna `/components`: classificou automaticamente por severidade e identificou um achado real de contraste (`serious: ["color-contrast"]` no token demonstrativo `#c76545` sobre `#f7faf8`, razão `3.71:1`), demonstrando na prática o valor da inspeção em navegador real.
     - Fixture de teste intencional: detectou ativamente `["image-alt", "label", "button-name"]`.
5. **Lighthouse CI (`npm run audit:lighthouse`):**
   - Executado via `lhci autorun --config=lighthouserc.json` sobre o artefato estático:
     - **Performance:** `100/100`
     - **Accessibility:** `100/100`
     - **Best Practices:** `96/100`
     - **SEO:** `100/100`
   - Relatórios JSON e HTML salvos em `.lighthouseci/` (ignorado pelo Git).
6. **Validações Estruturais, Lint, Typecheck e Segurança:**
   - `npm run validate:framework`: **PASS** (`10 skills base + 8 skills 21st.dev, 11 workflows sob demanda, 5 papéis, 5 MCPs configurados`).
   - `npm run lint`: **PASS** (0 erros).
   - `npm run typecheck`: **PASS** (0 erros).
   - `npm run audit:quality`: **PASS**.
   - `npm audit --omit=dev`: **PASS** (`found 0 vulnerabilities`).

---

## 7. Tabela Consolidada de Status das Ferramentas

| Ferramenta | Instalada | Configurada | Testada | Responsabilidade |
|---|---|---|---|---|
| **21st.dev MCP & CLI** | Sim (`@21st-dev/cli@1.18.0` + 8 skills) | Sim (`opencode.jsonc` + Antigravity) | Sim (`whoami`, `usage`, `search`, `skills check`) | `frontend-specialist` e `design-specialist` |
| **Higgsfield MCP & CLI** | Sim (`@higgsfield/cli` + 9 skills `higgsfield-*`) | Sim (`opencode.jsonc` + Antigravity + workspace ativo) | Sim (`higgsfield account status` aprovado; 10/10 créditos intactos) | `design-specialist` (Visual Agent, mediante autorização) |
| **Context7 MCP** | N/A (MCP Remoto) | Sim (`opencode.jsonc` + Antigravity) | Sim (`HTTP 200`, `initialize` e `tools/list` com `Context7 v4.5.0`) | `manager`, `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist` |
| **Serena MCP** | Sim (`serena-agent@2.1.1.dev0` via `uv`) | Sim (`opencode.jsonc` + Antigravity) | Parcial (Pacote instalado; execução binária local bloqueada por WDAC `os error 4551` no Windows 11 — alternativa Docker documentada) | `frontend-specialist`, `seo-specialist`, `qa-specialist`, `manager` |
| **Repomix CLI & MCP** | Sim (`repomix@1.19.0` global) | Sim (`repomix.config.json` + MCP em `opencode.jsonc` e Antigravity) | Sim (Empacotamento com Secretlint e servidor `repomix --mcp`) | `manager` (sob demanda em análises amplas) |
| **Playwright CLI** | Sim (`@playwright/test` em `devDependencies`) | Sim (`playwright.config.ts` + `tests/e2e/site.spec.ts`) | Sim (`6/6 passed` em 1440px, 768px, 375px e 320px no Google Chrome) | `qa-specialist` |
| **axe-core** | Sim (`@axe-core/playwright` em `devDependencies`) | Sim (`tests/accessibility/axe.spec.ts`) | Sim (`3/3 passed`, detecção ativa validada em rota real, showcase e fixture) | `qa-specialist` e `frontend-specialist` |
| **Lighthouse CI** | Sim (`@lhci/cli` global) | Sim (`lighthouserc.json` + `scripts/audit-lighthouse.mjs`) | Sim (`100` Perf / `100` A11y / `96` BP / `100` SEO) | `qa-specialist`, `performance-engineering` e `seo-specialist` |
| **GSAP / Motion / Rive** | Disponibilidade Seletiva (não instaladas no boilerplate) | Sim (`AI_ARSENAL.md` + skill `motion-design`) | Sim (Diretrizes e regras validadas no Framework) | `frontend-specialist` e `design-specialist` |

---

## 8. Etapas Pendentes de Ação do Usuário

1. **Higgsfield MCP (Login OAuth):** Concluir a autenticação OAuth no navegador quando for utilizar o conector pela primeira vez (conforme Etapa A).
2. **Serena MCP no Windows 11 (Opcional):** Caso deseje ativar o Serena MCP localmente no Windows 11 com *Smart App Control* ativo, execute via Docker oficial (`ghcr.io/oraios/serena:latest`) ou autorize os binários do `uv` na política do Windows e altere `"disabled": false` no bloco `serena` de `opencode.jsonc`.
