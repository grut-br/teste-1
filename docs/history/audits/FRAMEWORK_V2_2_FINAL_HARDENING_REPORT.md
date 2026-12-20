# FRAMEWORK V2.2 — FINAL HARDENING REPORT

**Data da Auditoria e Hardening Final:** 11 de novembro de 2026  
**Ambiente:** Windows 11 (10.0.26200) / PowerShell / Google Antigravity IDE / OpenCode V2 (`@opencode/cli@2.2.5`)  
**Baselines de Referência:**
- `FRAMEWORK_V2_2_MCP_INTEGRATION_REPORT.md` (Etapa A — 21st.dev & Higgsfield)
- `FRAMEWORK_V2_2_AGENT_INTELLIGENCE_QUALITY_REPORT.md` (Etapa B + C — Context7, Serena, Repomix & Quality Engineering)

---

## 1. Situação Final do Serena MCP (`github.com/oraios/serena`)

### 1.1. Diagnóstico da Incompatibilidade no Windows 11 (`os error 4551`)
- **Causa Raiz:** O pacote `serena-agent@2.1.1.dev0` foi instalado via `uv tool install` em `C:\Users\lucas\AppData\Roaming\uv\tools\serena-agent` (Python 3.14, com override de `pyyaml>=6.0.3` para wheel `cp314`). Contudo, ao invocar o executável `C:\Users\lucas\.local\bin\serena.exe` (ou via `uvx`), o kernel do Windows 11 bloqueia o processo com:
  > `Uma política de Controle de Aplicativo bloqueou este arquivo. (os error 4551)`
- **Política de Segurança:** O erro `4551` decorre do **Smart App Control (Controle Inteligente de Aplicativos) / Windows Defender Application Control (WDAC)** ativo no host Windows 11, que impede a execução de binários trampoline gerados localmente pelo `uv` sem assinatura digital EV/Microsoft. Em estrita conformidade com as regras de segurança do Framework, **nenhuma política de segurança do Windows foi desativada, contornada ou enfraquecida**.

### 1.2. Avaliação da Alternativa Oficial via Docker (`ghcr.io/oraios/serena:latest`)
Foram executadas verificações no ambiente host para avaliar a disponibilidade de containers:
- `docker --version` / `Get-Command docker`: **NÃO ENCONTRADO (`NOT FOUND`)**.
- `docker compose version` / `Get-Command docker-compose`: **NÃO ENCONTRADO (`NOT FOUND`)**.
- `Get-Command podman`: **NÃO ENCONTRADO (`NOT FOUND`)**.
- `Test-Path "C:\Program Files\Docker\Docker\resources\bin\docker.exe"`: **`False`**.
- `wsl --status` / `wsl -l -v`: **WSL não está instalado** (`O Subsistema do Windows para Linux não está instalado. Você pode instalar executando 'wsl.exe --install'`).

### 1.3. Decisão de Configuração e O Que Precisa Ser Instalado
- Como o **Docker Desktop** e o **WSL2** não estão instalados na máquina host atual, o handshake MCP via container (`ghcr.io/oraios/serena:latest`) não pôde ser executado localmente nesta sessão.
- Seguindo a regra obrigatória da tarefa (*"Não substitua a configuração existente antes de validar a alternativa"* e *"Só altere `"disabled": true` para `"disabled": false` depois de comprovar funcionamento no cliente"*):
  - A configuração existente do `serena` em `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json` e `C:\Users\lucas\.gemini\config\mcp_config.json` foi **preservada intacta**.
  - O estado `"disabled": true` em `opencode.jsonc` foi **mantido** para impedir falhas de inicialização do cliente.
- **Pré-requisitos Documentados em `docs/development/MCP_INTEGRATIONS.md` (Seção 9.2) para Habilitação Futura via Docker:**
  1. Instalar o **WSL2** em PowerShell elevado (`wsl.exe --install`) e reiniciar o sistema.
  2. Instalar o **Docker Desktop for Windows** (com engine WSL2 habilitado).
  3. Baixar a imagem oficial: `docker pull ghcr.io/oraios/serena:latest`.
  4. Testar inicialização, handshake MCP JSON-RPC (`initialize` / `tools/list`) e consulta semântica no repositório:
     ```powershell
     docker run --rm -i -v "${PWD}:/workspaces/projects" ghcr.io/oraios/serena:latest serena start-mcp-server --transport stdio --context ide-assistant --project /workspaces/projects
     ```
  5. Após comprovar o funcionamento do container no cliente, atualizar o comando em `opencode.jsonc` para `docker run` e alterar `"disabled": false`.

---

## 2. Acessibilidade — Correção do Achado do `axe-core` em `/components`

### 2.1. Investigação do Token de Origem e Elementos Afetados
- **Achado original (`axe-core` WCAG 2.2 AA):** Na rota `/components`, textos utilizando a cor `#c76545` sobre o fundo `#f7faf8` apresentavam razão de contraste de **`3.71:1`**, abaixo do mínimo exigido de **4,5:1** para texto normal (`13.1px`, `font-weight: 700`).
- **Token central identificado em `src/styles/globals.css`:**
  - Tema padrão `:root` (`clinic`): `--color-accent: #c76545` sobre `--color-background: #f7faf8` (`3.71:1`) e com `--color-on-accent: #ffffff` (`3.90:1`).
  - Tema secundário `[data-theme="editorial"]`: `--color-accent: #b8793f` sobre `--color-background: #f5f0e8` (`3.17:1`) e com `--color-on-accent: #ffffff` (`3.49:1`).
- **Elementos afetados pelo token `--color-accent` em `src/styles/globals.css`:**
  1. `.section-eyebrow` (`color: var(--color-accent)` — texto normal `0.82rem` / `13.1px`, uppercase, `font-weight: 700` sobre `--color-background`).
  2. `.cta-section--accent .cta-section__inner` (`background: var(--color-accent); color: var(--color-on-accent)` — fundo de banner CTA com texto branco `#ffffff`).
  3. `.ds-surface--accent` (`background: var(--color-accent); color: var(--color-on-accent)` — card de destaque do Design System).
  4. `.process-steps__number` (`color: var(--color-accent)` — numeração da seção de etapas).
  5. `.ds-theme-preview__index` e `.ds-theme-preview__eyebrow` (`color: var(--color-accent)` — cartões de pré-visualização de temas).
  6. `.ds-link:hover` (`color: var(--color-accent)` — estado hover de links).

### 2.2. Correção Aplicada no Token Central (`src/styles/globals.css`)
Como `--color-accent` atua simultaneamente como cor de texto sobre fundos claros (`#f7faf8` / `#ffffff`) e como cor de fundo sob texto branco (`--color-on-accent: #ffffff`), o token central foi ajustado mantendo a família cromática terracota/âmbar do Design System e garantindo conformidade WCAG 2.2 AA ($\ge 4,5:1$) em ambos os papéis:

| Tema | Token | Valor Anterior | Contraste Anterior | Novo Valor | Novo Contraste (vs Background) | Novo Contraste (vs `#ffffff` / `--color-on-accent`) | Status WCAG 2.2 AA |
|---|---|---|---|---|---|---|---|
| `:root` (`clinic`) | `--color-accent` | `#c76545` | `3.71:1` (vs `#f7faf8`) / `3.90:1` (vs `#ffffff`) | **`#a84b2b`** | **`5.39:1`** (vs `#f7faf8`) / **`5.04:1`** (vs `#eef4f1`) | **`5.67:1`** (vs `#ffffff`) | **Aprovado ($\ge 4,5:1$)** |
| `[data-theme="editorial"]` | `--color-accent` | `#b8793f` | `3.17:1` (vs `#f5f0e8`) / `3.49:1` (vs `#ffffff`) | **`#8a5220`** | **`5.60:1`** (vs `#f5f0e8`) / **`4.94:1`** (vs `#ebe2d3`) | **`6.24:1`** (vs `#fffdf8`) / **`6.16:1`** (vs `#ffffff`) | **Aprovado ($\ge 4,5:1$)** |

### 2.3. Reexecução de `npm run audit:accessibility`
O arquivo `tests/accessibility/axe.spec.ts` foi atualizado para exigir **zero violações WCAG 2.2 AA (`expect(results.violations).toEqual([])`)** em todas as 4 rotas reais do projeto, mantendo a 5ª suíte com a fixture intencional de teste de violações (incluindo o par antigo `#c76545` sobre `#f7faf8`, botão sem nome acessível e imagem sem `alt`) para comprovar que o `axe-core` permanece ativo e detectando problemas reais:
- `✓ Rota real (/) não possui violações WCAG 2.2 AA no axe-core` — **0 violações**
- `✓ Rota real (/components) não possui violações WCAG 2.2 AA no axe-core` — **0 violações**
- `✓ Rota real (/conversion) não possui violações WCAG 2.2 AA no axe-core` — **0 violações**
- `✓ Rota real (/design-system) não possui violações WCAG 2.2 AA no axe-core` — **0 violações**
- `✓ Verificação de detecção ativa: axe-core detecta problemas reais em fixture intencional de teste` — **Passou (detectou `color-contrast`, `button-name` e `image-alt`)**

---

## 3. Situação da Autenticação Higgsfield (Zero Consumo de Créditos)

Nenhuma operação de geração de imagem, vídeo ou tratamento visual foi executada. Os créditos da conta permanecem 100% intactos.

1. **Higgsfield CLI (`@higgsfield/cli`) — Autenticado e Operacional:**
   - Verificado via `higgsfield account status`:
     - Conta: `programacaopls@gmail.com` (`free plan, 10 credits` — **10/10 créditos preservados**).
     - Workspace ativo: `Private` (`d4cfd571-99bf-437d-bd64-0c971a237cb9`).
     - 9 skills oficiais (`higgsfield-*`) instaladas e sincronizadas em `.agents/skills/`.
2. **Servidor Remoto Higgsfield MCP (`https://mcp.higgsfield.ai/mcp`) — OAuth 2.1 Configurado:**
   - Verificado via handshake HTTP não destrutivo (`POST https://mcp.higgsfield.ai/mcp` com método `initialize`):
     - Resposta: `HTTP 401 Unauthorized` com header oficial `WWW-Authenticate: Bearer resource_metadata="https://mcp.higgsfield.ai/.well-known/oauth-protected-resource/mcp", scope="openid email offline_access"`.
   - **Nota de Transparência (Sem Simulação):** O login concluído no `@higgsfield/cli` autentica o CLI local; o conector MCP HTTP em `https://mcp.higgsfield.ai/mcp` utiliza uma sessão OAuth 2.1 independente por cliente IDE.
   - **Instruções Documentadas em `docs/development/MCP_INTEGRATIONS.md` (Seção 3.2):**
     - **Google Antigravity IDE:** Abrir **Additional Options (...) > MCP Servers**, localizar `higgsfield` e clicar em **Authenticate / Sign in** para concluir o login OAuth no navegador quando desejar usar o conector MCP diretamente.
     - **OpenCode V2:** Executar `opencode mcp auth higgsfield` (ou iniciar sessão com o servidor `higgsfield`) e concluir o login OAuth no navegador.

---

## 4. Resultados Completos das Suítes de Regressão

Todas as 8 verificações obrigatórias foram executadas e aprovadas com **exit code 0**:

| Comando Executado | Resultado | Detalhes / Métricas Reais |
|---|---|---|
| `npm run validate:framework` | **PASS (0 erros)** | `Agent Framework V2.2 (Etapa A+B+C) validado: 10 skills base + 8 skills 21st.dev + 9 skills Higgsfield, 11 workflows sob demanda, 5 papéis, 5 MCPs configurados` |
| `npm run lint` | **PASS (0 erros / 0 warnings)** | `eslint .` concluído sem alertas. |
| `npm run typecheck` | **PASS (0 erros)** | `tsc --noEmit` concluído sem erros de tipagem. |
| `npm run test:e2e` | **PASS (6/6 testes)** | Chromium headless nos viewports `1440px`, `768px`, `375px` e `320px`, validando `/`, `/components` (menu mobile, Hero, CTAs, FAQ, links) e `/conversion` (validação de formulário sem envio externo). |
| `npm run audit:accessibility` | **PASS (5/5 testes)** | **0 violações WCAG 2.2 AA** em `/`, `/components`, `/conversion` e `/design-system` + 1 teste de detecção ativa com fixture intencional de violação. |
| `npm run audit:lighthouse` | **PASS (exit code 0)** | **Performance: 100/100**, **Accessibility: 100/100**, **Best Practices: 96/100**, **SEO: 100/100** (relatórios salvos em `.lighthouseci/`). |
| `npm run audit:quality` | **PASS (exit code 0)** | Acessibilidade estrutural, segurança estrutural (headers, env, JSON-LD, WhatsApp e analytics) e orçamento W7 validados. |
| `npm audit --omit=dev` | **PASS (`found 0 vulnerabilities`)** | Zero vulnerabilidades em dependências de produção (`next`, `react`, `react-dom`). |

---

## 5. Confirmação de Preservação do Ecossistema Framework V2.2

- **5 Agentes Canônicos Preservados (`.agents/agents/` e `opencode.jsonc`):**
  - `manager`, `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist`.
- **11 Workflows Operacionais Preservados (`.agents/workflows/`):**
  - `W0-discovery-briefing` a `W10-maintenance-evolution`.
- **27 Skills Preservadas (`.agents/skills/`):**
  - 10 skills originais do núcleo + 8 skills oficiais `21st-*` + 9 skills oficiais `higgsfield-*`.
- **5 Servidores MCP Preservados (`opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `C:\Users\lucas\.gemini\config\mcp_config.json`):**
  - `21st` (`https://21st.dev/api/mcp`)
  - `higgsfield` (`https://mcp.higgsfield.ai/mcp`)
  - `context7` (`https://mcp.context7.com/mcp`)
  - `repomix` (`repomix --mcp`)
  - `serena` (`uvx --from git+https://github.com/oraios/serena serena start-mcp-server`, mantido com `"disabled": true` em `opencode.jsonc` até instalação futura de WSL2 + Docker Desktop).

---

## 6. Pendências Externas Remanescentes (Ação Exclusiva do Usuário / Sistema Operacional)

1. **Instalação de WSL2 + Docker Desktop no Windows 11 (Opcional, para habilitar o Serena MCP):**
   - Caso deseje utilizar o servidor `serena` sem alterar a política WDAC / Smart App Control do Windows 11, instale o WSL2 (`wsl.exe --install`) e o Docker Desktop, valide a imagem `ghcr.io/oraios/serena:latest` conforme documentado na Seção 9.2 de `docs/development/MCP_INTEGRATIONS.md` e então altere `"disabled": false` em `opencode.jsonc`.
2. **Autenticação OAuth do Conector MCP Higgsfield na UI do Cliente (Sob Demanda):**
   - O CLI `@higgsfield/cli` já está autenticado (`programacaopls@gmail.com`, 10 créditos). Quando desejar acionar o servidor MCP remoto `higgsfield` diretamente pela interface do Google Antigravity ou OpenCode, clique em **Authenticate** no painel de MCP Servers do respectivo cliente.
