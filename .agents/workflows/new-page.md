# Workflow: new-page

**Objetivo:** adicionar página/rota a um projeto existente sem romper sua arquitetura.
**Skills (sob demanda):** `briefing-strategy`, `seo-engineering`, `quality-assurance`; `frontend-implementation` conforme stack; acionar `frontend-design`, `copywriting`, `accessibility-ux`, `motion-design` ou `21st-*` apenas quando pertinentes.
**Sequência:**
1. **Requisitos e Código Existente:** detectar arquitetura local (WEB TEMPLATE vs projeto independente), fazer pre-flight no `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` e inspecionar rotas/contratos com `Select-String` + `read_file` (sem recomendar `Serena MCP` enquanto desabilitada) → modelar conteúdo conforme o projeto.
2. **Descoberta e Implementação:** consultar **`Context7` MCP** (`context7`) se houver dúvida de API → buscar blocos no `21st.dev` apenas se autenticado (fallback: composição local) e avaliar mídia via `Higgsfield` apenas se autorizado e acessível → implementar rota, acessibilidade e metadata.
3. **Validação:** detectar e executar os scripts disponíveis no projeto (links, semântica, `lint`, `typecheck`, build, Playwright CLI e `axe-core`; `npm run test:e2e` e `npm run audit:accessibility` quando no WEB TEMPLATE; observar protocolo `EACCES 127.0.0.1`).
**Conclusão:** rota integrada à arquitetura local, semântica e responsividade validadas com evidências reais.
