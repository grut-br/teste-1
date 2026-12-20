# RESOURCE EXECUTION EVIDENCE — Sprint A2

Este relatório distingue rigorosamente três níveis de uso dos recursos do Agent Framework V2.2 durante a inicialização e execução do projeto-piloto `SERVICEHUB`:
- **Roteamento:** o agente soube que o recurso existe e deveria ser considerado.
- **Descoberta:** o agente abriu, leu ou inspecionou o contrato/configuração/estado real do recurso.
- **Execução:** o recurso foi efetivamente acionado em ação real (tool call, CLI, teste ou validação) com resultado observado.

---

## 1. Matriz de Evidência: Roteamento vs Descoberta vs Execução

| Recurso | Categoria | Roteamento | Descoberta | Execução | Evidência Real Observada |
|---|---|---|---|---|---|
| `manager` (`.opencode/agents/manager.md`) | Agente canônico | Sim | Sim | **Sim** | Subagente `2eb89e97-2919-478d-bd74-4d7fb1f5d2f5` assumiu o papel de `manager` e executou `/init-project` em modo captura bruta |
| `design-specialist`, `frontend-specialist`, `qa-specialist`, `seo-specialist` | Agentes canônicos | Não acionados | Avaliados na matriz | **Não executados** | Correto para escopo backend-first sem UI web nem SEO público nesta etapa |
| `init-project` (`.opencode/commands/init-project.md` + `.agents/workflows/init-project.md`) | Comando / Workflow | Sim | Sim | **Sim** | Fluxo de 11 passos executado ponta a ponta na Fase 1 e validado na Fase 2–5 |
| `briefing-strategy` | Skill | Sim | Sim | **Sim** | Lida na Fase 1 e Fase 2; aplicada em `PROJECT_BRIEF.md` (fatos, requisitos, lacunas) |
| `backend-architecture` | Skill | Sim | Sim | **Sim** | Lida na Fase 1 e Fase 2; guiou camadas, DDL multi-tenant, transações ACID, erros e health check |
| `application-security` | Skill | Sim | Sim | **Sim** | Lida na Fase 1 e Fase 2; guiou RBAC `deny-by-default`, anti-IDOR, validação estrita e testes negativos (`401/403/404/422/500`) |
| `frontend-design`, `accessibility-ux`, `quality-assurance` | Skills | Sim (Fase 1) | Lidas pelo subagente na Fase 1 | **Não executadas em código** | Mantidas como planejadas para Marco 3 (UI), pois o piloto executado foi backend/API-only |
| 23 demais skills (`copywriting`, `seo-engineering`, `motion-design`, `performance-engineering`, `frontend-implementation`, `21st-*`, `higgsfield-*`) | Skills | Avaliadas | Avaliadas pela Matrix | **Omitidas justificadamente** | Economia de contexto e aderência ao escopo SaaS backend sem dependências visuais/mídia pagas |
| `context7` MCP (`resolve-library-id`, `query-docs`) | MCP | Sim | Sim (schemas lidos) | **Sim (8 chamadas reais)** | Fase 1: `resolve-library-id` (`drizzle-orm`, `zod`). Fase 2: `resolve-library-id` + `query-docs` para `/drizzle-team/drizzle-orm-docs`, `/websites/zod_dev`, `/fastify/fastify` e `/websites/supabase` |
| `repomix` MCP / CLI (`1.19.0`) | MCP / CLI | Sim | Sim (`repomix.config.json` + `--version`) | **Verificado apenas no pre-flight** | Não empacotado pois o piloto partiu de diretório vazio (`--version` = `1.19.0`) |
| `21st` MCP / CLI | MCP / CLI | Sim | Sim (`opencode.jsonc` + env) | **Bloqueado no pre-flight** | `21st usage --json` retornou exit 1 (`Not signed in`); MCP desconectado; `API_KEY_21ST` ausente |
| `higgsfield` MCP / CLI | MCP / CLI | Sim | Sim (`opencode.jsonc`) | **Bloqueado no sandbox / Excluído** | `higgsfield account status` retornou `Acesso negado` em `C:\Users\lucas\.config\higgsfield\config.json`; zero créditos consumidos |
| `serena` MCP | MCP | Sim | Sim (`opencode.jsonc`: `disabled: true`) | **Indisponível (Fallback ativo)** | Fallback aplicado com `Select-String` + `read_file` + `tsc` (`rg` ausente no PATH) |
| Node.js `v24.11.1` (`node:http`, `node:sqlite`, `node:crypto`, `node:test`) | Runtime nativo | Sim | Sim | **Sim** | Executou `run-tests.mjs` (**11/11 aprovados** fora do sandbox; 6 unitários no sandbox + 5 HTTP com `BypassSandbox: true`) |
| TypeScript `tsc` (`6.0.3`) | Compilador local | Sim | Sim | **Sim** | `tsc -p .ai-workspace/validation/independent-saas-pilot/tsconfig.json --noEmit` (exit 0) e compilação para `os.tmpdir()` |
| `Playwright` (`1.65.0`) / `lhci` (`0.16.0`) | CLIs QA | Sim | Verificados no pre-flight | **Não executados** | Piloto sem interface web renderizada nesta fase |
| Regressões da raiz (`validate:framework`, `lint`, `typecheck`, `framework-routing.test.mjs`) | Suíte do repositório hospedeiro | Sim | Sim | **Sim (4/4 aprovados)** | Executados na Fase 6 garantindo ausência de regressão no framework e no boilerplate |

---

## 2. Resource Usage Log (Consolidado Sprint A2)

| Recurso | Categoria | Motivo da Seleção | Resultado | Falha / Indisponibilidade | Alternativa / Fallback Usado |
|---|---|---|---|---|---|
| `/init-project` + Registry + Matrix | Workflow / Governança | Inicialização independente sem acoplamento ao WEB TEMPLATE | Executado integralmente | Leitura de `package.json` ocorreu após skills no subagente | Registrado em `INIT_PROJECT_OPERATIONAL_AUDIT.md` |
| `briefing-strategy`, `backend-architecture`, `application-security` | Skills | Domínio, arquitetura multi-tenant em camadas e segurança aplicada | Executadas integralmente | Lacuna de subagente especialista backend dedicado | Coordenado pelo `manager`/agente principal + `context7` |
| `context7` MCP | MCP | Validar APIs reais de `drizzle-orm`, `zod`, `fastify` e `supabase` RLS | Executado (8 tool calls reais) | Servidor duplicado `mcp-integrations_context7` no runtime | Usado apenas `context7` |
| `serena` MCP | MCP | Inspeção simbólica | Indisponível (`disabled: true` / WDAC) | `rg` também ausente no PATH | `Select-String` + `read_file` + `tsc` |
| `21st` MCP / CLI | MCP / CLI | Pre-flight obrigatório | Indisponível (`Not signed in` / `401`) | MCP desconectado e sem token | Dispensável no PoC API; UI local planejada |
| `higgsfield` MCP / CLI | MCP / CLI | Pre-flight obrigatório | Bloqueado no sandbox (`Acesso negado`) | MCP desconectado | Excluído; zero créditos consumidos |
| Node.js `v24.11.1` (`node:http`, `node:sqlite`, `node:test`) | Runtime nativo | Fundação mínima executável sem instalar pacotes não aprovados | Executado (**11/11** testes aprovados) | Sandbox bloqueou loopback `127.0.0.1` (`EACCES`) na integração HTTP; `node:sqlite` emite `ExperimentalWarning` | Integração reexecutada com `BypassSandbox: true`; PostgreSQL marcado para produção |
| `Fastify`, `Zod`, `Drizzle ORM`, `PostgreSQL`, `Vitest`, `Pino` | Pacotes alvo | Stack de produção recomendada e validada | Documentados como **"A instalar no projeto alvo após aprovação"** | Não instalados por regra da Sprint A2 | Adaptadores nativos equivalentes no PoC |
| `npm run validate:framework`, `lint`, `typecheck`, `framework-routing.test.mjs` | Regressão raiz | Confirmar zero regressão após criar o piloto | Executados e aprovados (4/4; `9/9` testes de roteamento) | Nenhuma | N/A |
