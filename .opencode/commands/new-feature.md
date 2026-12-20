---
description: Planeja, implementa e valida uma nova funcionalidade preservando a arquitetura do projeto
agent: manager
---

Execute a implementação de funcionalidade para: $ARGUMENTS

1. **Objetivo e Classificação:** `STANDARD` (ou `COMPLEX` se envolver múltiplos módulos/backend).
2. **Contexto e Detecção:** inspecionar o projeto atual primeiro (`package.json`, rotas, arquitetura, scripts). Se for WEB TEMPLATE, verificar `PROJECT_STATUS.md` e `docs/architecture/FEATURE_COMPATIBILITY_MATRIX.md`; se for projeto externo/existente, preservar sua arquitetura sem impor o boilerplate.
3. **Recursos e Seleção:** consultar `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (pre-flight). Selecionar `context7` MCP para APIs/versões reais; `repomix` (filtrado) apenas se exigir análise multi-pasta.
4. **Workflow e Skills:** seguir `.agents/workflows/new-feature.md`. Skills condicionais ao domínio: `briefing-strategy` e `quality-assurance`; para UI, `frontend-implementation`, `accessibility-ux`, `performance-engineering` (+ `frontend-design`/`motion-design`/`seo-engineering` apenas se houver impacto); para backend/dados/auth, `backend-architecture` e `application-security`.
5. **Agentes e Fallbacks:** `manager` define escopo e valida compatibilidade; delega UI ao `frontend-specialist` e validação ao `qa-specialist` (sem obrigar subagentes se o coordenador executar adequadamente; em backend/API, `manager` coordena com `context7` registrando a lacuna de subagente backend dedicado). Sem `serena`, usar `Select-String` + `read_file` + verificação nativa.
6. **Validação e Entregáveis:** comandos reais detectados no projeto (build, testes funcionais/server-side/E2E e acessibilidade pertinentes; respeitar protocolo `EACCES 127.0.0.1`) e `Resource Usage Log`.
