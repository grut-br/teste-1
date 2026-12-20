# SPRINT A2.1 COMPLETION REPORT — Operational Hardening & Agent Workflow Refinement

**Projeto:** Agent Framework V2.2 (`web-template` + Projetos Independentes)  
**Branch:** `main` (zero commits automáticos)  
**Data:** 2026-12-07  
**Status:** Concluída — aguardando avaliação humana (Sprint A3 não iniciada automaticamente).

---

## 1. Problema Observado na Sprint A2

A validação operacional do `/init-project` com o projeto-piloto `SERVICEHUB` (Sprint A2) revelou atritos e lacunas reais que exigiam endurecimento operacional sem alterar a arquitetura central do framework:

1. **Divergências entre o `AI_CAPABILITY_REGISTRY.md` e o ambiente Windows real:**
   - `rg` (ripgrep) era citado como fallback junto a `Select-String`, porém não está instalado no `PATH` deste ambiente.
   - `higgsfield` CLI aparecia como autenticada de forma genérica, mas dentro do sandbox Windows falha com `Acesso negado` ao tentar ler `C:\Users\lucas\.config\higgsfield\config.json` (enquanto o MCP permanece desconectado e a CLI fora do sandbox exige autorização de créditos).
   - Testes de integração HTTP em `127.0.0.1` (`node:http`) falhavam no sandbox com `EACCES`, exigindo protocolo claro para distinguir bloqueio ambiental de falha funcional.
   - Os servidores `context7` / `mcp-integrations_context7` e `repomix` / `mcp-integrations_repomix` aparecem simultaneamente no ambiente, gerando risco de chamadas duplicadas.
2. **Ordem de inspeção e desperdício de contexto no `/init-project`:** na captura bruta da A2, o agente carregou 6 skills (incluindo `frontend-design`, `accessibility-ux` e `quality-assurance`) antes de inspecionar `package.json` e confirmar se a entrega inicial incluía UI.
3. **Resquícios do WEB TEMPLATE em skills compartilhadas:** `frontend-design`, `accessibility-ux` e `quality-assurance` ainda citavam comandos e ferramentas acoplados ao boilerplate (`npm run validate:accessibility`, `build:static`, `Serena MCP`, `21st-ui-explore`) sem separação clara para projetos independentes.
4. **Detalhe de TypeScript `6.0.3` em backend Node.js:** `tsc` exigiu `"types": ["node"]` explícito no `tsconfig.json` do piloto para resolver `node:*`, `Buffer` e `process`.
5. **Isolamento de subprojetos no repositório hospedeiro:** `tsconfig.json` (`**/*.ts`) e `eslint.config.mjs` (`eslint .`) da raiz varrem arquivos dentro de `.ai-workspace/validation/`.

---

## 2. Correções Realizadas (Tarefas 1 a 6)

### Tarefa 1 — `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`
- Criado [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../../OPERATIONAL_ENVIRONMENT_GUIDE.md) concentrando os detalhes ambientais de Windows/Sandbox, evitando poluir o Registry.
- Atualizado [`AI_CAPABILITY_REGISTRY.md`](../../../AI_CAPABILITY_REGISTRY.md):
  - **`rg` vs `Select-String`:** `rg` marcado como opcional e condicionado à verificação prévia no `PATH`; `Select-String` priorizado no Windows PowerShell junto a `read_file` e `tsc --noEmit`, sem recomendar instalação automática de `rg`.
  - **`higgsfield` (3 estados):** diferenciados explicitamente (1) MCP desconectado, (2) CLI autenticada fora do sandbox (créditos limitados + autorização explícita) e (3) CLI bloqueada no sandbox (`Acesso negado` em `C:\Users\lucas\.config\higgsfield\config.json`), proibindo presumir disponibilidade no sandbox ou contornar permissões/copiar credenciais.
  - **Loopback `127.0.0.1` (`EACCES`) — Seção 3.1:** protocolado em 6 passos (executar normalmente primeiro, distinguir falha funcional vs bloqueio ambiental, registrar evidência, solicitar autorização fora do sandbox quando disponível, nunca desabilitar segurança globalmente e nunca declarar teste aprovado sem execução real).
  - **MCPs duplicados — Seção 2.6:** investigada a causa real (`context7`/`repomix` globais do host vs `mcp-integrations_context7`/`mcp-integrations_repomix` do plugin [`.agents/plugins/mcp-integrations/mcp_config.json`](../../../.agents/plugins/mcp-integrations/mcp_config.json), com schemas byte a byte idênticos); definidos `context7` e `repomix` como identificadores canônicos preferenciais, mantendo o plugin sem remoção automática para preservar portabilidade e `validate:framework`.

### Tarefa 2 e Tarefa 5 — Refinamento do `/init-project`
- Reorganizados [`.agents/workflows/init-project.md`](../../../.agents/workflows/init-project.md) e [`.opencode/commands/init-project.md`](../../../.opencode/commands/init-project.md):
  - **Passos 1–4 obrigatórios antes de selecionar skills:** diretório de trabalho -> `package.json` -> stack/runtime/scripts -> classificação do workspace (vazio, existente, WEB TEMPLATE ou independente).
  - **Carregamento Condicional de Skills:** perfis **API-first / Backend-first** (`briefing-strategy` se necessário, `backend-architecture`, `application-security`, sem carregar automaticamente UI/SEO/motion/`21st-*`/`higgsfield-*`), **Projetos com frontend** e **Landing pages** (`new-landing-page.md`), mantendo seleção contextual e justificada.
  - **Isolamento de projetos independentes:** recomendação preferencial de diretório/repositório separado para produção; `.ai-workspace/validation/` restrito a experimentos sem confundir scripts; proibição de alterar automaticamente `tsconfig.json` ou `eslint.config.mjs` da raiz; detecção de configs herdadas e registro de limitações no `Resource Selection Plan`.

### Tarefa 3 — Desacoplamento das 3 Skills Compartilhadas
Reestruturadas sem alterar identidade ou remover conhecimento técnico, separando explicitamente **Núcleo Agnóstico**, **Adaptações WEB TEMPLATE** e **Projetos Independentes**:
- [`.agents/skills/frontend-design/SKILL.md`](../../../.agents/skills/frontend-design/SKILL.md) — `21st` e `Higgsfield` condicionados ao `AI_CAPABILITY_REGISTRY.md` e pre-flight (com fallback local explícito).
- [`.agents/skills/accessibility-ux/SKILL.md`](../../../.agents/skills/accessibility-ux/SKILL.md) — `npm run validate:accessibility` e `audit:accessibility` restritos às Adaptações WEB TEMPLATE; projetos independentes detectam ferramentas nativas sem presumir validadores do boilerplate.
- [`.agents/skills/quality-assurance/SKILL.md`](../../../.agents/skills/quality-assurance/SKILL.md) — `build:static`, `build:runtime` e `validate:*` restritos às Adaptações WEB TEMPLATE; proibição explícita de recomendar `Serena MCP` enquanto desabilitada; instrução de tratamento de bloqueio ambiental (`EACCES 127.0.0.1`) e uso de `Select-String` + `read_file` + `tsc`.

### Tarefa 4 — Orientação Contextual TypeScript/Node
- Adicionada Seção `5.1 Orientação Contextual TypeScript para Backend Node.js` em [`.agents/skills/backend-architecture/SKILL.md`](../../../.agents/skills/backend-architecture/SKILL.md): verificar versão do `typescript` e presença de `@types/node` (sem presumir instalação), configurar `"types": ["node"]` quando aplicável (como no TypeScript `6.0.3`), não impor em projetos puramente frontend e validar com o `tsc` real do projeto-alvo.

### Tarefa 6 — Testes de Regressão Comportamentais
- Ampliado [`tests/unit/framework-routing.test.mjs`](../../../tests/unit/framework-routing.test.mjs) preservando os 9 cenários anteriores e adicionando 9 testes comportamentais (`Sprint A2.1 — Operational Hardening & Workflow Refinement`) com parsers de seções Markdown e sequenciamento numérico validando ordem de inspeção, políticas de carregamento condicional, isolamento de seções nas 3 skills, regras de `rg`/`Serena`/`Higgsfield`/`127.0.0.1`, orientação TypeScript/Node e MCPs duplicados.

---

## 3. Arquivos Criados e Modificados

| Arquivo | Ação | Finalidade |
|---|---|---|
| [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../../OPERATIONAL_ENVIRONMENT_GUIDE.md) | Criado | Guia detalhado de `Select-String`/`rg`, Higgsfield, loopback `127.0.0.1`, MCPs duplicados e isolamento no workspace |
| [`SPRINT_A2_1_COMPLETION_REPORT.md`](./SPRINT_A2_1_COMPLETION_REPORT.md) | Criado | Relatório de conclusão da Sprint A2.1 |
| [`AI_CAPABILITY_REGISTRY.md`](../../../AI_CAPABILITY_REGISTRY.md) | Modificado | Correção de `rg`, 3 estados do Higgsfield, regra da Serena, Seção 2.6 (MCPs duplicados) e Seção 3.1 (loopback) |
| [`.agents/workflows/init-project.md`](../../../.agents/workflows/init-project.md) | Modificado | Inspeção prévia obrigatória, carregamento condicional de skills e regras de isolamento |
| [`.opencode/commands/init-project.md`](../../../.opencode/commands/init-project.md) | Modificado | Espelhamento enxuto da nova ordem e regras de isolamento/carregamento condicional |
| [`.agents/skills/frontend-design/SKILL.md`](../../../.agents/skills/frontend-design/SKILL.md) | Modificado | Separação em Núcleo Agnóstico, Adaptações WEB TEMPLATE e Projetos Independentes |
| [`.agents/skills/accessibility-ux/SKILL.md`](../../../.agents/skills/accessibility-ux/SKILL.md) | Modificado | Separação em Núcleo Agnóstico, Adaptações WEB TEMPLATE e Projetos Independentes |
| [`.agents/skills/quality-assurance/SKILL.md`](../../../.agents/skills/quality-assurance/SKILL.md) | Modificado | Separação em Núcleo Agnóstico, Adaptações WEB TEMPLATE e Projetos Independentes + remoção de recomendação à Serena |
| [`.agents/skills/backend-architecture/SKILL.md`](../../../.agents/skills/backend-architecture/SKILL.md) | Modificado | Seção `5.1` contextual sobre TypeScript/Node (`"types": ["node"]`) |
| [`tests/unit/framework-routing.test.mjs`](../../../tests/unit/framework-routing.test.mjs) | Modificado | 9 novos testes comportamentais da Sprint A2.1 (totalizando 18 testes) |

**Decisão sobre ADRs:** Nenhum novo ADR foi criado em `docs/architecture/ARCHITECTURE_DECISIONS.md`, pois a Sprint A2.1 realizou endurecimento operacional e documental preservando integralmente a arquitetura central do framework (5 agentes, 29 skills, 12 comandos/workflows, Registry + Matrix).

---

## 4. Evidência da Validação Executada

Todos os comandos obrigatórios foram executados após as edições finais e encerraram com **exit code 0**:

1. `npm run validate:framework` -> `Agent Framework V2.2+A1.1 validado: 10 skills base + 2 skills full-stack + 8 skills 21st.dev + 9 skills Higgsfield (29 total), 12 workflows/comandos, 5 papéis consistentes, 5 MCPs configurados`
2. `npm run lint` (`eslint .`) -> **0 erros**
3. `npm run typecheck` (`tsc --noEmit`) -> **0 erros**
4. `node --test tests/unit/framework-routing.test.mjs` -> **18/18 testes aprovados** (`9` cenários A1+A1.1 e `9` testes comportamentais A2.1, `0` falhas, `0` pulados)

---

## 5. Pendências Não Resolvidas (Por Restrição ou Decisão Externa)

- **`21st` CLI/MCP:** continua dependendo de autenticação manual (`21st login` / sign-in) pelo usuário para sair do estado `401`.
- **`higgsfield` MCP e `serena` MCP:** `higgsfield` MCP aguarda OAuth 2.1; `serena` continua `"disabled": true` em `opencode.jsonc` devido ao WDAC no Windows 11 sem Docker Desktop + WSL2.
- **`rg` e `docker` ausentes no `PATH`:** preservados sem instalação global automática conforme restrição do ambiente.
- **Lacuna de subagente backend/segurança dedicado:** mantida conscientemente nesta sprint para preservar a invariante canônica de 5 agentes.

---

## 6. Impactos sobre Projetos Independentes e sobre o WEB TEMPLATE

- **Projetos Independentes:** ganham inicialização mais enxuta via `/init-project` (inspeção antes de carregar skills, economia de contexto em API-first), orientação clara para diretório/repositório separado, uso imediato das três skills compartilhadas sem falsos requisitos do boilerplate e orientação contextual para Node/TypeScript (`"types": ["node"]`).
- **WEB TEMPLATE:** zero alteração em `src/`, zero alteração em `tsconfig.json` / `eslint.config.mjs` da raiz, invariante de 5 agentes e 29 skills preservada e todas as adaptações específicas do boilerplate explicitamente resguardadas nas seções dedicadas.
