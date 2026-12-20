# OPERATIONAL ENVIRONMENT GUIDE — Restrições e Comportamento Real do Ambiente Windows

Este guia complementa [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md) com evidências operacionais verificadas neste host Windows (`Node.js v24.11.1`, `npm 11.6.2`, `TypeScript 6.0.3`, PowerShell 5.1 e modo sandbox).

---

## 1. Busca Textual: `Select-String` vs Ripgrep (`rg`)

- **Estado real verificado:** `rg` (ripgrep) **não** está instalado no `PATH` padrão deste ambiente.
- **Regra operacional:**
  - `rg` é **opcional** e seu uso é **condicionado** à confirmação prévia de disponibilidade no ambiente (ex.: `Get-Command rg -ErrorAction SilentlyContinue`).
  - No Windows PowerShell, **priorize `Select-String`** quando `rg` não estiver instalado.
  - Utilize **`read_file`** (leitura segmentada) e **`tsc --noEmit`** como ferramentas complementares para inspeção de tipos e referências enquanto `serena` permanecer desabilitada.
  - **Nunca** recomende nem execute instalação automática ou global de ripgrep (`rg`).

---

## 2. Higgsfield (`higgsfield` MCP e CLI) — Três Estados Distintos

O catálogo e o pre-flight devem distinguir rigorosamente três estados diferentes observados na prática:

1. **MCP `higgsfield` desconectado:** aguarda autenticação OAuth 2.1 na sessão MCP atual.
2. **CLI `higgsfield` (`1.2.2`) autenticada fora do sandbox:** conta em plano gratuito com créditos limitados; qualquer geração exige **autorização explícita do usuário** antes do gasto de créditos.
3. **CLI `higgsfield` bloqueada dentro do sandbox:** `higgsfield account status` falha com erro de permissão (`Acesso negado` ao ler `%USERPROFILE%\.config\higgsfield\config.json`), pois o arquivo de configuração reside fora do workspace.

### Regras Obrigatórias para Higgsfield
- **Nunca** interprete uma autenticação existente fora do sandbox como disponibilidade operacional dentro do sandbox.
- **Nunca** tente contornar permissões de segurança, ler diretórios de configuração fora do escopo autorizado ou copiar credenciais para dentro do workspace.
- Quando indisponível ou sem autorização de créditos, adote imediatamente o fallback local (ativos reais do cliente, SVG ou CSS).

---

## 3. Loopback HTTP (`127.0.0.1`) no Windows Sandbox (`EACCES`)

Testes de integração, E2E (`Playwright`), `axe-core`, `Lighthouse CI` ou servidores locais que escutam ou conectam em `127.0.0.1` (`localhost`) podem falhar com **`connect EACCES 127.0.0.1:<porta>`** quando executados dentro do sandbox Windows (embora testes unitários puros em memória passem normalmente).

### Protocolo Obrigatório de Execução
1. **Executar primeiro normalmente:** execute sempre a suíte ou build no modo padrão antes de assumir bloqueio.
2. **Distinguir falha funcional de bloqueio ambiental:** verifique se o erro é `EACCES 127.0.0.1` (bloqueio de loopback pelo sandbox) ou um erro real de código, asserção, compilação ou contrato HTTP.
3. **Registrar a evidência literal:** documente quais testes passaram no sandbox e exatamente qual erro de loopback ocorreu nos testes afetados.
4. **Solicitar autorização / execução fora do sandbox quando disponível:** somente quando o ambiente oferecer execução controlada fora do sandbox (`BypassSandbox: true` com aprovação apropriada), reexecute apenas o comando que exige loopback mantendo o foco mínimo.
5. **Nunca desabilitar controles de segurança globalmente.**
6. **Nunca declarar testes aprovados sem execução real** (um teste bloqueado por `EACCES` é um teste **não concluído no sandbox**, não um teste aprovado).

---

## 4. MCPs Duplicados (`context7` / `repomix` vs `mcp-integrations_*`)

### Diagnóstico Real de Origem
Neste ambiente aparecem simultaneamente:
- `context7` e `mcp-integrations_context7`
- `repomix` e `mcp-integrations_repomix`

Inspeção dos diretórios MCP e arquivos de configuração revelou que **não são aliases automáticos**, mas **duas exposições paralelas do mesmo servidor**:
- Os nomes sem prefixo (`context7`, `repomix`) vêm da configuração global do host Antigravity.
- Os nomes prefixados (`mcp-integrations_context7`, `mcp-integrations_repomix`) vêm do plugin de workspace [`.agents/plugins/mcp-integrations/mcp_config.json`](./.agents/plugins/mcp-integrations/mcp_config.json) (cujo `plugin.json` declara `"name": "mcp-integrations"`), expondo schemas JSON idênticos byte a byte.

> **Por que não remover automaticamente o plugin de workspace:** `.agents/plugins/mcp-integrations/mcp_config.json` é validado por `scripts/validate-agent-framework.mjs` e garante portabilidade em hosts onde os MCPs globais não estejam pré-configurados.

### Critérios Operacionais de Seleção
- **Identificador canônico preferencial:** `context7` e `repomix` (nomes sem prefixo).
- **Critério de seleção:** use o identificador canônico preferencial sempre que estiver conectado; recorra a `mcp-integrations_context7` ou `mcp-integrations_repomix` apenas se a instância global equivalente estiver ausente ou desconectada.
- **Como evitar chamadas duplicadas:** escolha **um único identificador por servidor** no início da tarefa e mantenha-o durante toda a execução; nunca dispare `context7` e `mcp-integrations_context7` (ou `repomix` e `mcp-integrations_repomix`) em paralelo para a mesma consulta.
- **Como identificar conflitos de ferramentas:** compare a lista de servidores conectados e seus schemas antes da primeira chamada; se ambos expuserem os mesmos tool names (`resolve-library-id`/`query-docs` ou `pack_codebase`/etc.) e mesmos endpoints/comandos, trate o par com prefixo `mcp-integrations_` como espelho redundante de fallback e registre apenas um identificador no `Resource Usage Log`.

---

## 5. Isolamento de Projetos Independentes no Workspace Hospedeiro

Quando este repositório (`web-template`) estiver aberto no workspace:
- O `tsconfig.json` da raiz (`"include": ["**/*.ts", "**/*.tsx"]`) e o `eslint.config.mjs` da raiz (`eslint .`) inspecionam arquivos dentro de subpastas (inclusive `.ai-workspace/**`).
- **Recomendação padrão:** criar projetos de produção independentes em **diretório ou repositório separado**, fora da árvore do WEB TEMPLATE.
- **Projetos experimentais internos (`.ai-workspace/validation/`):** podem permanecer isolados ali para provas operacionais, mas não devem ter artefatos `dist/*.js` deixados no diretório, nem provocar alterações automáticas no `tsconfig.json` ou `eslint.config.mjs` da raiz.
