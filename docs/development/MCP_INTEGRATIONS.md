# Integrações MCP do Framework V2.2 (21st.dev, Higgsfield, Context7, Serena e Repomix)

Este documento descreve a arquitetura, autenticação, governança, custos e operação dos cinco servidores **Model Context Protocol (MCP)** configurados no ambiente de desenvolvimento do Framework V2.2.

> **Escopo e Estado Operacional Atual:** Estas integrações pertencem ao ambiente de desenvolvimento (não entram no runtime do projeto). Para verificar o **estado operacional real** neste host Windows (`21st` `401`/offline, `higgsfield` MCP offline + CLI bloqueada no sandbox, `serena` `"disabled": true`, e identificadores canônicos `context7`/`repomix` evitando duplicados `mcp-integrations_*`), consulte sempre [`AI_CAPABILITY_REGISTRY.md`](../../AI_CAPABILITY_REGISTRY.md) e [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../OPERATIONAL_ENVIRONMENT_GUIDE.md).

---

## 1. Visão Geral dos MCPs Integrados

| MCP | Finalidade | Endpoint Oficial | Documentação Oficial |
|---|---|---|---|
| **21st.dev MCP** | Descoberta, inspeção, seleção e adaptação de componentes de interface (React/Tailwind), temas, ícones SVG e referências visuais. | `https://21st.dev/api/mcp` | [https://docs.21st.dev/mcp](https://docs.21st.dev/mcp) |
| **Higgsfield MCP** | Geração e tratamento de ativos visuais (imagens, vídeos, upscale, remoção de fundo e expansão de imagens) para projetos web. | `https://mcp.higgsfield.ai/mcp` | [https://higgsfield.ai/mcp](https://higgsfield.ai/mcp) |
| **Context7 MCP** | Recuperação de documentação técnica oficial e exemplos atualizados por versão (Next.js, React, Tailwind, TypeScript, Playwright, GSAP, Motion, Rive). | `https://mcp.context7.com/mcp` | [https://context7.com/](https://context7.com/) / [github.com/upstash/context7](https://github.com/upstash/context7) |
| **Serena MCP** *(atualmente `"disabled": true`)* | Compreensão e navegação semântica de código via LSP (indisponível no Windows WDAC sem Docker/WSL2; usar fallback `Select-String` + `read_file`). | `uvx --from git+https://github.com/oraios/serena serena start-mcp-server` (Stdio) | [https://github.com/oraios/serena](https://github.com/oraios/serena) |
| **Repomix MCP & CLI** | Preparação de contexto consolidado e seguro (XML/Markdown com Secretlint) para auditorias arquiteturais amplas sob demanda. | `repomix --mcp` (Stdio) / CLI `repomix` | [https://github.com/yamadashy/repomix](https://github.com/yamadashy/repomix) |

---

## 2. Onde as Integrações Estão Registradas

O ambiente utiliza convenção compatível com **Google Antigravity** e **OpenCode V2**:

1. **OpenCode V2 (`opencode.jsonc`):**
   - Configura os cinco servidores MCP (`21st`, `higgsfield`, `context7`, `repomix`, e `serena` com `"disabled": true`).
2. **Plugin de Workspace do Antigravity (`.agents/plugins/mcp-integrations/`):**
   - `plugin.json` e `mcp_config.json` expondo `21st`, `higgsfield`, `context7`, `repomix` e `serena` (em `context7` e `repomix`, o prefixo `mcp-integrations_*` gera instâncias espelho — usar os identificadores canônicos sem prefixo conforme `OPERATIONAL_ENVIRONMENT_GUIDE.md`).
3. **Configuração Global do Antigravity (`~/.gemini/config/mcp_config.json`):**
   - Registro global de servidores MCP conectados no host.
4. **CLI e Skills Oficiais do 21st.dev:**
   - CLI oficial `@21st-dev/cli` instalado globalmente (`npm i -g @21st-dev/cli`).
   - 8 skills oficiais instaladas globalmente (`npx @21st-dev/cli install-skill`) e sincronizadas em `.agents/skills/`:
     - `21st-cli-use`
     - `21st-ai`
     - `21st-registry`
     - `21st-design-sync`
     - `21st-ui-build`
     - `21st-ui-explore`
     - `21st-ui-review`
     - `21st-video`

---

## 3. Processo de Autenticação

### 3.1. 21st.dev (CLI e MCP)

O 21st.dev suporta dois mecanismos complementares e seguros (nunca salve chaves em arquivos versionados):

1. **Sessão interativa via CLI (Recomendado para desenvolvimento local):**
   ```bash
   21st login
   ```
   Abre o navegador, autentica a conta e salva o token localmente em `~/.config/21st/auth.json`. Para verificar o status:
   ```bash
   21st whoami
   21st usage
   ```
2. **Variável de ambiente para clientes MCP HTTP (`opencode.jsonc` / Antigravity):**
   Caso utilize chamadas diretas via cliente MCP HTTP sem o CLI, gere uma chave em `https://21st.dev/settings/api-keys` (ou `https://21st.dev/mcp`) e defina no ambiente local do sistema operacional:
   ```powershell
   # PowerShell (sessão atual ou perfil do usuário)
   $env:API_KEY_21ST = "sua_chave_aqui"
   $env:TWENTYFIRST_TOKEN = "sua_chave_aqui"
   ```

### 3.2. Higgsfield (CLI Oficial + MCP OAuth 2.1)

O ecossistema Higgsfield opera em duas camadas independentes de autenticação OAuth:

1. **Higgsfield CLI (`@higgsfield/cli`) — Autenticado fora do sandbox / Bloqueado no sandbox:**
   - Autenticado fora do sandbox via fluxo OAuth PKCE (`higgsfield auth login`), com credenciais locais em `%USERPROFILE%\.config\higgsfield\config.json` e **9 skills oficiais** em `.agents/skills/higgsfield-*`. **Dentro do sandbox Windows**, `higgsfield account status` falha com `Acesso negado`; nunca interprete autenticação externa como disponibilidade dentro do sandbox nem copie credenciais para o workspace.
   - Para verificar o status da conta sem consumir créditos:
     ```bash
     higgsfield account status
     ```
2. **Servidor Higgsfield MCP (`https://mcp.higgsfield.ai/mcp`) — OAuth 2.1 por Cliente IDE:**
   - O endpoint `https://mcp.higgsfield.ai/mcp` utiliza **OAuth 2.1** (`WWW-Authenticate: Bearer resource_metadata="https://mcp.higgsfield.ai/.well-known/oauth-protected-resource/mcp"`, escopos `openid email offline_access`).
   - **Não existem nem devem ser solicitadas API keys estáticas** para o Higgsfield MCP.
   - **Como autenticar o conector MCP no cliente:**
     - **No Google Antigravity IDE / App**: abra **Additional Options (...) > MCP Servers**, localize o servidor `higgsfield` e clique em **Authenticate / Sign in** quando solicitado para concluir o login OAuth no navegador com sua conta Higgsfield.
     - **No OpenCode V2**: execute `opencode mcp auth higgsfield` (ou inicie uma sessão com o servidor remoto `higgsfield`, que possui `oauth: true` por padrão) e conclua o fluxo OAuth aberto no navegador.

---

## 4. Agentes Autorizados e Governança

| Agente | Papel no Framework | Uso do 21st.dev | Uso do Higgsfield MCP |
|---|---|---|---|
| `manager` | Orquestrador Primário | Delega pesquisa/implementação de UI ao `frontend-specialist` e exploração visual ao `design-specialist`. | Avalia necessidade de mídia e **exige autorização explícita do usuário** antes de delegar geração ao `design-specialist`. |
| `frontend-specialist` | Especialista Frontend | **Autorizado** (pesquisa, consulta de código, adaptação ao Design System, revisão determinística). | Não utiliza diretamente. |
| `design-specialist` | Design & Visual / Creative Agent | **Autorizado** (exploração de direções visuais e temas de referência). | **Autorizado mediante aprovação explícita do usuário** para gerar/tratar imagens e vídeos. |
| `seo-specialist` | Especialista SEO | Não utiliza. | Não utiliza. |
| `qa-specialist` | Especialista QA | Pode executar `21st review` local (sem custo) como apoio de inspeção. | Não utiliza. |

---

## 5. Como Utilizar Cada Integração

### 5.1. Utilizando o 21st.dev (Fluxo do `frontend-specialist`, se autenticado no pre-flight)

1. **Definir direção visual e consultar tokens locais primeiro:**
   Verifique o design system do projeto alvo (`src/config/visual.ts`, `src/styles/globals.css` e `src/components/` quando no WEB TEMPLATE, ou tokens locais em projetos independentes).
2. **Pesquisar componentes ou logos:**
   ```bash
   21st search "pricing section" --type c --limit 5
   21st logo "whatsapp" --limit 3 --json
   ```
3. **Consultar o código do componente antes de implementar:**
   ```bash
   21st get <id>
   ```
4. **Adaptar à arquitetura do projeto-alvo:**
   - **Não instale dependências desnecessárias** no projeto.
   - Adapte classes e variáveis para os tokens do projeto; se for o **WEB TEMPLATE**, preserve Server Components por padrão e compatibilidade com `npm run build:static` / `npm run build:runtime`.
5. **Validar após a implementação:** execute os comandos reais do projeto (no WEB TEMPLATE: `npm run lint`, `npm run typecheck`, `npm run build:static`).

### 5.2. Utilizando o Higgsfield MCP (Fluxo do `design-specialist` / Visual Agent)

1. **Verificar necessidade, sandbox e alinhamento artístico:**
   Avalie direção de arte, paleta, proporção (`16:9`, `4:3`, `1:1`, `9:16`), resolução, orçamento de performance e disponibilidade real (MCP conectado ou autorização fora do sandbox) antes de propor geração.
2. **Solicitar autorização explícita ao usuário:**
   Informe ao usuário qual operação será executada (geração de imagem, geração de vídeo, upscale, remoção de fundo ou expansão de imagem) e aguarde confirmação explícita por consumir créditos.
3. **Executar a ferramenta e integrar o ativo:**
   Após a aprovação, acione a ferramenta aprovada, salve o ativo otimizado no diretório estático do projeto (`public/` quando Next.js/WEB TEMPLATE) e configure `alt`, `width`, `height` e carregamento adequado.

---

## 6. Custos, Quotas e Limitações Conhecidas

### 21st.dev
- **Pesquisa de catálogo e logos (`search`, `logo`, `theme`):** gratuita e sem consumo de créditos.
- **Recuperação de código (`21st get` / `add`):** possui quota diária gratuita no plano Free (2 recuperações/dia) e ilimitada em planos pagos (Builder).
- **Geração com IA hospedada (`21st generate` / `iterate`):** requer acesso AI habilitado no plano (`aiGenerationEnabled: true`) e consome créditos da conta 21st.dev. Quando `aiGenerationEnabled` for `false`, os agentes devem pesquisar/consultar componentes do catálogo e adaptá-los localmente sem chamar `generate`.

### Higgsfield MCP
- **Consumo de créditos:** **Todas as operações de geração e tratamento de mídia no Higgsfield MCP (imagens, vídeos, upscale, remoção de fundo, expansão) consomem créditos da conta do usuário.**
- **Proibição de uso automático:** É estritamente proibido iniciar gerações em testes automatizados, validações de ambiente ou sem pedido/autorização explícita do usuário.

---

## 7. Solução de Problemas (Troubleshooting)

1. **Erro `Not signed in` no CLI do 21st.dev:**
   - Execute `21st login` no terminal e conclua a autenticação no navegador, ou configure a variável de ambiente `API_KEY_21ST`.
2. **Erro `401 Unauthorized` no servidor MCP `21st`:**
   - Verifique se a variável `API_KEY_21ST` está definida na sessão do terminal antes de iniciar o cliente MCP, ou utilize os comandos equivalentes via CLI (`21st search`, `21st get`) que leem a sessão de `~/.config/21st/auth.json`.
3. **Erro `401 Unauthorized` no servidor MCP `higgsfield`:**
   - Comportamento esperado enquanto o fluxo OAuth não for concluído pelo usuário no cliente MCP. Abra o painel de servidores MCP do IDE/cliente e clique para autenticar via OAuth no navegador.
4. **Limite de quota atingido no 21st.dev (`limitReached` / `ai_subscription_required`):**
   - Consulte `21st usage --json`. Não repita chamadas de geração hospedada se `aiGenerationEnabled` for `false`; implemente o componente localmente usando os tokens do Design System.

---

## 8. Como Desativar as Integrações

Caso deseje desativar temporária ou permanentemente um ou ambos os MCPs sem quebrar o projeto:

1. **No OpenCode V2 (`opencode.jsonc`):**
   Altere `"disabled": false` para `"disabled": true` no servidor desejado (`"21st"` ou `"higgsfield"`):
   ```json
   "mcp": {
     "servers": {
       "21st": {
         "type": "remote",
         "url": "https://21st.dev/api/mcp",
         "oauth": false,
         "headers": { "x-api-key": "{env:API_KEY_21ST}" },
         "disabled": true
       },
       "higgsfield": {
         "type": "remote",
         "url": "https://mcp.higgsfield.ai/mcp",
         "disabled": true
       }
     }
   }
   ```
2. **No Google Antigravity:**
   - Desative o plugin `mcp-integrations` na interface de configurações (**Plugins > mcp-integrations**) ou via CLI (`agy plugin disable mcp-integrations`), e remova a entrada correspondente de `~/.gemini/config/mcp_config.json`.
3. **Para encerrar a sessão local do 21st.dev CLI:**
   ```bash
   21st logout
   ```

---

## 9. Context7, Serena e Repomix (Etapa B — Inteligência e Contexto)

### 9.1. Context7 MCP (`https://mcp.context7.com/mcp`)
- **Finalidade:** Consultar documentação técnica oficial atualizada antes de implementar APIs de bibliotecas (`resolve-library-id` → `query-docs`).
- **Autenticação:** Funciona imediatamente sem chave no plano público (`oauth: false`). Para limites maiores de requisição, pode-se configurar uma chave gratuita obtida em `https://context7.com` ou autenticar via `opencode mcp auth context7`.
- **Regras de uso:** Priorizar a versão exata instalada no `package.json`; consultar apenas o tópico específico da dúvida; não usar em tarefas triviais.

### 9.2. Serena MCP (`github.com/oraios/serena`)
- **Finalidade:** Navegação semântica em repositórios via Language Server Protocol (busca de símbolos, definições, referências e edições localizadas).
- **Gerenciamento de Estado e Índice Local (`.serena/`):**
  - **Onde mantém estado:** Ao ser inicializado em um projeto, o Serena cria um diretório `.serena/` na raiz do repositório (contendo `project.yml`, configurações de linguagem e memórias/cache do LSP) e logs/configuração global em `~/.serena/`. O diretório `.serena/` está incluído no `.gitignore`.
  - **Como inicializar/indexar:** `uvx --from git+https://github.com/oraios/serena serena project index` (ou automaticamente ao iniciar o `start-mcp-server --project .`).
  - **Como atualizar:** O servidor LSP atualiza os símbolos incrementalmente durante a sessão, ou manualmente reexecutando `serena project index`.
  - **Como limpar o estado:** Remova a pasta `.serena/` do projeto (`Remove-Item -Recurse -Force .serena`) caso deseje recriar o índice do zero.
- **Compatibilidade no Windows 11 (Smart App Control / WDAC `os error 4551`):**
  - Em máquinas Windows 11 com **Controle Inteligente de Aplicativos (Smart App Control / WDAC, `os error 4551`)** ativo e Python 3.14, o sistema operacional bloqueia a execução do binário trampoline `serena.exe` gerado pelo `uv` em `~/.local/bin/` e extensões nativas locais não assinadas digitalmente pela Microsoft/EV.
  - Seguindo a diretriz de segurança do Framework (**nunca desativar nem enfraquecer políticas de segurança do Windows**), a alternativa oficial recomendada pela Oraios é executar o Serena via **Docker** (`ghcr.io/oraios/serena:latest`).
  - **Pré-requisitos para habilitar a alternativa oficial via Docker neste host Windows 11 (atualmente sem WSL2 e sem Docker instalados):**
    1. Instalar o **WSL2** (Subsistema do Windows para Linux) em um PowerShell como Administrador e reiniciar o computador:
       ```powershell
       wsl.exe --install
       ```
    2. Instalar o **Docker Desktop for Windows** (com backend WSL2 ativado) e confirmar que `docker --version` e `docker compose version` respondem no terminal.
    3. Baixar a imagem oficial do Serena:
       ```powershell
       docker pull ghcr.io/oraios/serena:latest
       ```
    4. Validar o handshake MCP e a consulta semântica no repositório via container:
       ```powershell
       docker run --rm -i -v "${PWD}:/workspaces/projects" ghcr.io/oraios/serena:latest serena start-mcp-server --transport stdio --context ide-assistant --project /workspaces/projects
       ```
    5. Atualizar o comando do servidor `serena` em `opencode.jsonc` para utilizar `docker run` e somente então alterar `"disabled": true` para `"disabled": false`. Enquanto o Docker não estiver instalado na máquina, `"disabled": true` deve ser mantido em `opencode.jsonc`.

### 9.3. Repomix CLI & MCP (`repomix` / `repomix --mcp`)
- **Finalidade:** Empacotar subconjuntos do repositório em um artefato XML/Markdown compacto e auditado por Secretlint (`repomix.config.json`).
- **Diferença entre Serena e Repomix:**
  - **Serena:** Navegação cirúrgica e recuperação semântica de símbolos/referências pontuais durante desenvolvimento e bugfix.
  - **Repomix:** Preparação de contexto consolidado sob demanda (decisão do `manager`) para auditorias arquiteturais ou análises que cruzam várias pastas (`repomix --include "src/lib/**"`).
- **Regras de Segurança:** Respeita `.gitignore` e `repomix.config.json`, excluindo obrigatoriamente `.env`, `.env.*`, chaves privadas (`*.pem`, `*.key`), `node_modules/`, `.next/` e `out/`.

