---
description: Adiciona uma nova página respeitando arquitetura, SEO e acessibilidade do projeto
agent: manager
---

Execute a adição de página para: $ARGUMENTS

1. **Objetivo e Classificação:** `STANDARD`.
2. **Contexto e Recursos:** detectar arquitetura e scripts locais (WEB TEMPLATE vs projeto independente) e consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (`context7` se dúvida de API/routing; `Select-String` + `read_file` enquanto `serena` estiver desabilitada).
3. **Workflow e Skills:** seguir `.agents/workflows/new-page.md` com `briefing-strategy`, `seo-engineering`, `quality-assurance` (+ `frontend-implementation`, `frontend-design`, `copywriting`, `accessibility-ux`, `motion-design` conforme stack e necessidade).
4. **Agentes, Validação e Entregáveis:** `frontend-specialist` implementa rota + metadata conforme stack + `seo-specialist` revisa indexação/canonical + `qa-specialist` valida com os comandos reais do projeto (no boilerplate: `lint`, `typecheck`, build, `test:e2e` e `audit:accessibility`, observando `EACCES 127.0.0.1`) e `Resource Usage Log`.
